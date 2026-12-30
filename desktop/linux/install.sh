#!/bin/bash
# Apply the Linux Herdr desktop config (herdr-app). Backs up existing files as *.bak-<date>.
set -e
SRC="$(cd "$(dirname "$0")/config" && pwd)"; DST="$HOME/.config/herdr-app"; TS=$(date +%Y%m%d-%H%M%S)
mkdir -p "$DST/data" "$DST/layouts" "$DST/mods/mod-buttons" "$DST/mods/new-menu"
for f in keys.json settings.json data/quick-actions.json layouts/herdr-powertools.json mods/mod-buttons/main.js mods/new-menu/main.js; do
  [ -f "$DST/$f" ] && cp "$DST/$f" "$DST/$f.bak-$TS"
  cp "$SRC/$f" "$DST/$f"
done
echo "Applied. Check with: herdr-app check   (quick actions need lazygit, lazydocker, lazysql and terminal-browser in PATH)"
