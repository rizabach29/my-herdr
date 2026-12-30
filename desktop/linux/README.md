# Herdr desktop on Linux (herdr-app) — power setup

Linux Mint XFCE setup for the `herdr-app` desktop window. Config lives in `~/.config/herdr-app/`
(JSON, unlike the TOML `config.toml` used by the terminal client in the other docs).

| File | Purpose |
|---|---|
| `config/keys.json` | Shortcuts: Ctrl+V pastes in terminals; Alt+Shift+G/D/B/Q run the quick actions |
| `config/data/quick-actions.json` | Git (lazygit), Docker (lazydocker), Browser (terminal-browser), Database (lazysql) |
| `config/layouts/herdr-powertools.json` | Layout with the button bar |
| `config/mods/mod-buttons/main.js` | Bottom-bar buttons: Git, Docker, Database, Browser |
| `config/mods/new-menu/main.js` | "+" tab menu with Docker, Browser and Database rows (edited stock mod) |
| `config/settings.json` | App settings |
| `NOTES.md` | Setup log |

Apply: `./install.sh` (backs up existing files first).

Tools expected in `~/.local/bin`: `lazygit`, `lazydocker`, `lazysql`, `terminal-browser`.
Note: lazysql 0.7.0 ignores paste in the SQL editor; build from upstream main until the fix is released.
