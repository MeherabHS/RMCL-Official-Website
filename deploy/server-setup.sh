#!/usr/bin/env bash
# Runs ON the Droplet (deploy.sh uploads and starts it). Sets up nginx to serve the static site and send the
# contact form, with HTTPS. Safe to run again on every deploy. Needs root. Files come from /tmp/rmcl-deploy.
#
# Can't-break-the-site rules:
#   - /etc/nginx is backed up first; if ANY step fails, or the homepage doesn't answer afterwards, the previous
#     nginx setup (and the previous copy of the site) are restored automatically and nginx keeps serving.
#   - The contact-form keys file is checked (check-keys.sh) before nginx ever reads it.
#   - nginx is only reloaded after `nginx -t` passes, never restarted blind.
#   - If the njs module can't be installed, the site still goes live, just without the contact form.
set -Eeuo pipefail
DOMAIN=rm-consultants.asia
SRC=/tmp/rmcl-deploy
SITE=/var/www/rmcl
STAMP=$(date +%Y%m%d-%H%M%S)
BACKUP=/root/nginx-backups/nginx-$STAMP.tgz

say() { echo "[rmcl] $*"; }

[ -f "$SITE/out/index.html" ] && [ -f "$SITE/out/404.html" ] || { say "No complete site in $SITE/out: run deploy.sh, which uploads it first."; exit 1; }

# ── Back up, and arm the automatic rollback ─────────────────────────────────
mkdir -p /root/nginx-backups
[ -d /etc/nginx ] && tar czf "$BACKUP" -C / etc/nginx
ls -1t /root/nginx-backups/nginx-*.tgz 2>/dev/null | tail -n +11 | xargs -r rm -f || true   # keep the last 10

rollback() {
  trap - ERR
  say "Something failed: restoring the previous nginx setup and site."
  if [ -f "$BACKUP" ]; then
    mv /etc/nginx "/etc/nginx.failed-$STAMP" && tar xzf "$BACKUP" -C / || mv "/etc/nginx.failed-$STAMP" /etc/nginx
  fi
  if [ -d "$SITE/out.old" ]; then
    rm -rf "$SITE/out.failed" && mv "$SITE/out" "$SITE/out.failed" && mv "$SITE/out.old" "$SITE/out"
  fi
  nginx -t >/dev/null 2>&1 && systemctl reload nginx
  say "Restored. The failed nginx files are in /etc/nginx.failed-$STAMP for a look."
  exit 1
}
trap rollback ERR

# ── 1. Packages: nginx, certbot; the njs module is optional (contact form) ──
missing=""
for p in nginx certbot curl openssl; do dpkg -s "$p" >/dev/null 2>&1 || missing="$missing $p"; done
if [ -n "$missing" ]; then
  say "Installing:$missing"
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq $missing
fi
FORM=on
if ! dpkg -s libnginx-mod-http-js >/dev/null 2>&1; then
  apt-get update -qq || true
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq libnginx-mod-http-js || FORM=off
fi
[ -f /usr/lib/nginx/modules/ngx_http_js_module.so ] || FORM=off
[ "$FORM" = off ] && say "WARNING: nginx's JavaScript module isn't available, so the site goes live WITHOUT the contact form."

# ── 2. Contact form files (the keys file is checked before it is used) ─────
mkdir -p "$SITE/acme" /etc/nginx/njs /etc/nginx/snippets
install -m 644 "$SRC/nginx-rmcl-headers.conf" /etc/nginx/snippets/rmcl-headers.conf
install -m 644 "$SRC/rmcl-contact.js" /etc/nginx/njs/rmcl-contact.js
if [ -f "$SRC/contact-keys.conf" ]; then
  bash "$SRC/check-keys.sh" "$SRC/contact-keys.conf"
  install -m 600 "$SRC/contact-keys.conf" /etc/nginx/rmcl-contact-keys.conf
elif [ -f /etc/nginx/rmcl-contact-keys.conf ] && bash "$SRC/check-keys.sh" /etc/nginx/rmcl-contact-keys.conf >/dev/null; then
  : # keep the keys already on the server
else
  install -m 600 "$SRC/contact-keys.example.conf" /etc/nginx/rmcl-contact-keys.conf
fi

# ── 3. Other enabled sites for this domain (the old Node.js site) would clash ──
for f in /etc/nginx/sites-enabled/*; do
  [ -e "$f" ] || continue
  [ "$(basename "$f")" = rmcl ] && grep -q "rmcl-contact" "$f" 2>/dev/null && continue   # our own config
  if grep -q "$DOMAIN" "$f" 2>/dev/null || [ "$(basename "$f")" = default ]; then
    say "Disabling nginx site: $f (kept in $BACKUP)"
    rm -f "$f"
  fi
done

# ── 4. HTTPS certificate for the domain and www (skipped when one already covers both) ──
CERT=/etc/letsencrypt/live/$DOMAIN/fullchain.pem
if [ ! -f "$CERT" ] || ! openssl x509 -in "$CERT" -noout -text | grep -q "DNS:www.$DOMAIN"; then
  say "Getting the HTTPS certificate..."
  cat > /etc/nginx/sites-enabled/rmcl <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN www.$DOMAIN;
    location /.well-known/acme-challenge/ { root $SITE/acme; }
}
EOF
  nginx -t
  systemctl reload nginx || systemctl start nginx
  certbot certonly --webroot -w "$SITE/acme" --cert-name "$DOMAIN" -d "$DOMAIN" -d "www.$DOMAIN" \
    --expand --non-interactive --agree-tos --register-unsafely-without-email
fi
mkdir -p /etc/letsencrypt/renewal-hooks/deploy
printf '#!/bin/sh\nnginx -t && systemctl reload nginx\n' > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
chmod 755 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh

# ── 5. The site config: tested before nginx uses it ─────────────────────────
CONF=$(mktemp)
if [ "$FORM" = on ]; then
  cp "$SRC/nginx-rmcl.conf" "$CONF"
else
  sed '/# >>> contact-form/,/# <<< contact-form/d' "$SRC/nginx-rmcl.conf" > "$CONF"
fi
install -m 644 "$CONF" /etc/nginx/sites-available/rmcl
rm -f "$CONF"
ln -sf /etc/nginx/sites-available/rmcl /etc/nginx/sites-enabled/rmcl
nginx -t
systemctl enable nginx >/dev/null 2>&1
systemctl reload nginx || systemctl start nginx
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow 'Nginx Full' >/dev/null; fi

# ── 6. Check it really works; roll back if the homepage doesn't answer ─────
sleep 1
page=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/" || true)
if [ "$page" != 200 ]; then
  say "Homepage answered $page instead of 200."
  rollback
fi
say "Homepage: OK"
if [ "$FORM" = on ]; then
  form=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 --resolve "$DOMAIN:443:127.0.0.1" -X POST \
    -H 'Content-Type: application/json' -d '{}' "https://$DOMAIN/api/contact" || true)
  # 400 = the handler ran and rejected the empty test form (nothing is sent)
  if [ "$form" = 400 ]; then say "Contact form handler: OK"; else say "WARNING: contact form check answered $form (want 400). The site itself is fine."; fi
  grep -q 'PASTE' /etc/nginx/rmcl-contact-keys.conf && say "NOTE: no Brevo key yet. Fill in deploy/contact-keys.conf and run deploy.sh again."
fi

trap - ERR
rm -rf "$SITE/out.failed" "$SRC"

# The old Node.js app is no longer used by nginx; it keeps running (and using memory) until stopped
if command -v pm2 >/dev/null && pm2 jlist 2>/dev/null | grep -q '"name"'; then
  say "NOTE: PM2 still runs the old app. To free its memory: pm2 delete all && pm2 save && pm2 unstartup systemd"
fi
say "Live: https://$DOMAIN"
