#!/usr/bin/env bash
# Builds the site and puts it live. Run from Git Bash (Windows) or any shell, in the project folder:
#
#   bash deploy/deploy.sh root@YOUR_DROPLET_IP
#
# First time and every update alike. Everything is checked on this computer before anything is uploaded;
# on the server, server-setup.sh rolls back automatically if anything fails, so the live site keeps working.
set -euo pipefail
SERVER="${1:?Usage: bash deploy/deploy.sh root@YOUR_DROPLET_IP}"
cd "$(dirname "$0")/.."

# One SSH connection for every step below, so a password is asked for only once
SSH_OPTS=(-o ControlMaster=auto -o "ControlPath=$HOME/.ssh/rmcl-%C" -o ControlPersist=120)

# 1. Checks before anything leaves this computer
[ -f deploy/contact-keys.conf ] && bash deploy/check-keys.sh deploy/contact-keys.conf
npm run build
for f in out/index.html out/404.html out/sitemap.xml out/robots.txt; do
  [ -s "$f" ] || { echo "Build output is incomplete ($f missing). Nothing was uploaded."; exit 1; }
done

# 2. The site: unpacked next to the live copy, then swapped in at once (the previous copy is kept as out.old)
echo "Uploading the site..."
tar -C out -czf - . | ssh "${SSH_OPTS[@]}" "$SERVER" 'set -e
  mkdir -p /var/www/rmcl && cd /var/www/rmcl
  rm -rf out.new && mkdir out.new && tar -xzf - -C out.new
  [ -f out.new/index.html ] || { echo "Upload incomplete; the live site was not touched."; rm -rf out.new; exit 1; }
  rm -rf out.old && if [ -d out ]; then mv out out.old; fi && mv out.new out'

# 3. Server setup files, then run the setup (it rolls back by itself on any failure)
echo "Uploading the server setup..."
files=(deploy/server-setup.sh deploy/check-keys.sh deploy/nginx-rmcl.conf deploy/nginx-rmcl-headers.conf deploy/rmcl-contact.js deploy/contact-keys.example.conf)
[ -f deploy/contact-keys.conf ] && files+=(deploy/contact-keys.conf)
tar -czf - "${files[@]}" | ssh "${SSH_OPTS[@]}" "$SERVER" 'set -e
  rm -rf /tmp/rmcl-deploy && mkdir -p /tmp/rmcl-deploy && chmod 700 /tmp/rmcl-deploy
  tar -xzf - -C /tmp/rmcl-deploy --strip-components=1
  sed -i "s/\r$//" /tmp/rmcl-deploy/*'

ssh "${SSH_OPTS[@]}" "$SERVER" 'bash /tmp/rmcl-deploy/server-setup.sh'
