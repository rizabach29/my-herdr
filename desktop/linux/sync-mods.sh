#!/bin/bash
# Copy the third-party mods listed in mods-list.txt from another machine that already has them.
# Usage: ./sync-mods.sh user@host     (source needs ~/.config/herdr-app/mods; uses rsync over SSH)
set -e
SRC="${1:?usage: $0 user@host}"; DST="$HOME/.config/herdr-app/mods"
mkdir -p "$DST"
rsync -a --files-from="$(dirname "$0")/mods-list.txt" "$SRC:.config/herdr-app/mods/" "$DST/"
echo "Copied $(wc -l < "$(dirname "$0")/mods-list.txt") mods. Verify with: herdr-app check"
