#!/usr/bin/env bash
# Checks deploy/contact-keys.conf before it goes anywhere near nginx. The file is included into the nginx config,
# so a typo, a stray quote or an injected directive could stop the whole website; this rejects all of that.
# Allowed: blank lines, # comments, and exactly the three `set $rmcl_... "value";` lines with plain characters.
# Usage: bash deploy/check-keys.sh path/to/contact-keys.conf   (exit 0 = safe). Fixes Windows line endings/BOM.
set -euo pipefail
FILE="${1:?Usage: check-keys.sh FILE}"
[ -f "$FILE" ] || { echo "check-keys: $FILE not found"; exit 1; }

# Notepad and friends: drop CR line endings and a UTF-8 byte-order mark
sed -i -e 's/\r$//' -e '1s/^\xEF\xBB\xBF//' "$FILE"

bad=0
n=0
while IFS= read -r line || [ -n "$line" ]; do
  n=$((n + 1))
  if [[ "$line" =~ ^[[:space:]]*(#.*)?$ ]]; then continue; fi
  if [[ "$line" =~ ^set\ \$rmcl_(brevo_api_key|sender_email|receiver_email)[[:space:]]+\"[A-Za-z0-9@._+-]+\"\;[[:space:]]*$ ]]; then continue; fi
  echo "check-keys: line $n is not allowed: $line"
  bad=1
done < "$FILE"

for v in brevo_api_key sender_email receiver_email; do
  c=$(grep -c "^set \$rmcl_$v " "$FILE" || true)
  [ "$c" = 1 ] || { echo "check-keys: \$rmcl_$v must be set exactly once (found $c)"; bad=1; }
done

if [ "$bad" = 1 ]; then
  echo "check-keys: fix $FILE (compare with deploy/contact-keys.example.conf). Nothing was changed on the server."
  exit 1
fi
grep -q 'PASTE' "$FILE" && echo "check-keys: OK, but no Brevo key yet: the form will ask visitors to email you instead."
exit 0
