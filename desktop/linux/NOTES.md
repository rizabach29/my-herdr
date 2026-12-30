# Local setup notes

Layout: `layouts/herdr-powertools.json` (copied from another machine, 2026-12-11).
The previous layout is `main`.

## Added 2026-12-11
- Quick actions (`data/quick-actions.json`): Git (Alt+Shift+G), Docker (Alt+Shift+D),
  Web browser (Alt+Shift+B). Keys backup: `keys.json.bak-before-power-setup`.
- Database: lazysql built from upstream main ad47f7d on 2026-12-13 (0.7.0 has a bug: SQL editor ignores paste; backup `~/.local/bin/lazysql-0.7.0.bak`; Go toolchain in `~/.local/opt/go`), Alt+Shift+Q, a bar button and a "+" menu row.
- The same three are buttons in the bottom bar (`mods/mod-buttons/main.js`, block width 750 in the layout).
- Tools in `~/.local/bin`: `lazygit` 0.67.0, `lazydocker` 0.25.2 (official releases,
  checksums verified; they do not update by themselves), `terminal-browser`.
- Claude skills in `~/.claude/skills`: `herdr-app`, `hc`, `terminal-browser`.
- herdr-chat 0.7.0 is installed. Uninstall:
  `curl -fsSL https://raw.githubusercontent.com/ChmaraX/herdr-chat/main/install.sh | sh -s -- --uninstall`
- The skillshare panel was removed; backup in `removed-skillshare/`.
- The "+" tab menu has Docker and Browser rows (`mods/new-menu/main.js`, an edited shipped mod).
