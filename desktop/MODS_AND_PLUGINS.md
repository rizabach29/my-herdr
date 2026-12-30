# Mods & Plugins (Desktop only)

Not supported on mobile — see note in [`../mobile/SETUP.md`](../mobile/SETUP.md).

## Mods

JS files that tweak layout/theme/keybindings/tab UI. Location: `~/.config/herdr-app/mods/<category>/main.js` (e.g. `tabs/main.js`, `agents/main.js`). Usually written by asking the agent conversationally ("put a timer on each tab") rather than hand-coded.

**Bundled stock mods** (`~/.config/herdr-app/mods/`, 24 folders) — the app's own UI chrome is built as mods (`tabs`, `pane`, `sidebar`/`sheet-side`, `menu`, `toast`, `confirm`, `files`, `help`, `machine-add`, `spaces`, `worktree`, `workspace-chrome`, `workspace-status`, `terminals-bar`, `terminals-pane`, `picker`, `peek`, `prompt`, `changes`, `agents`, `new-menu`, `sheet-pane`, `sheet-tabs`). Default, not something I added — don't touch unless the goal is reskinning core UI.

**Bundled example skin:** `win98` — optional "Herdr 98" layout (`layouts/win98.json` + `themes/win98.json` + the mod), full Windows 98 theme with taskbar, Start menu, window chrome, plus Minesweeper/Solitaire/Clippy easter eggs.

Not a config.toml setting — it's runtime app state, switched in-app:
- `ctrl-shift-l` cycles layouts (`main` → `terminals` → `win98` → ...)
- `ctrl-shift-p` opens the command palette — search "win98" to jump straight to it
- win98's own Start menu → Log Off to go back to normal

**User-added mods:**

| Category | File | What it does |
|---|---|---|
| see below | — | Linux desktop: 28 third-party mods (chat, git-panel, file-explorer, quick-actions, project-search, agent-usage, ...) — full list in [`linux/mods-list.txt`](linux/mods-list.txt). Source code is not stored here (about 54 MB, mixed licenses); copy them from a machine that has them with [`linux/sync-mods.sh`](linux/sync-mods.sh). |
| tabs/ui | `mod-buttons`, `new-menu` | Custom buttons and "+" menu — stored in [`linux/config/mods/`](linux/config/mods/). |

## Plugins

Shareable executable workflow packages (Bash/JS/Lua/Rust/any CLI), declared via `herdr-plugin.toml` manifest (`id`, `name`, `version`, `min_herdr_version`, optional `platforms`).

```bash
herdr plugin install owner/repo/subdir   # from GitHub
herdr plugin link /path/to/plugin        # local dev
```

Config/state dirs: `HERDR_PLUGIN_CONFIG_DIR` (user config), `HERDR_PLUGIN_STATE_DIR` (runtime state), `HERDR_PLUGIN_ROOT` (read-only source). Global per-user, active in every session. No sandboxing — review before installing.

**Installed:**

| Plugin | Source | Purpose |
|---|---|---|
| — | — | *(none yet)* |
