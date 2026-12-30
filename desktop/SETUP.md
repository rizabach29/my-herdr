# Herdr Desktop Setup

Platforms: macOS (Apple silicon), Linux (x86_64/arm64), Windows (x86_64).

## Bootstrap on a new machine

```powershell
# 1. Install (Windows; see herdr.dev/download for macOS/Linux)
powershell -c "irm https://releases.herdr.dev/app/install.ps1 | iex"

# 2. Apply the versioned config (run from repo root)
copy desktop\config\config.toml "$env:APPDATA\herdr\config.toml"    # Windows
# cp desktop/config/config.toml ~/.config/herdr/config.toml         # macOS/Linux

# 3. Reconnect known remote machines (needs an interactive terminal)
herdr machine add <user>@<host>   # see private notes for the real target
```

`desktop/config/config.toml` in this repo is the source of truth — edit it there, then re-copy, rather than editing the live file out of band.

## Config file location

| OS | Path |
|---|---|
| macOS/Linux | `~/.config/herdr/config.toml` |
| Windows | `%APPDATA%\herdr\config.toml` |

Override with env var `HERDR_CONFIG_PATH`. Resolve your actual path with `herdr --help`. Dump defaults with `herdr --default-config`.

Format is **TOML**. Invalid values fall back to defaults with a startup warning — safe to experiment.

Versioned copy: [`config/config.toml`](config/config.toml) — this is what step 2 above applies. No custom keybindings yet — defaults in effect.

## Keybindings — `[keys]`

Prefix system like tmux (default prefix `ctrl+b`):

```toml
[keys]
prefix = "ctrl+b"          # or ["ctrl+space", "ctrl+s"] for multiple
goto = "prefix+g"
next_tab = "prefix+n"
focus_pane_left = "prefix+h"
navigate_pane_down = "ctrl+j"   # direct shortcut, no prefix needed
next_tab = ["prefix+n", "ctrl+alt+]"]  # multiple bindings per action
```

Special keys: `enter`, `tab`, `esc`, `left/right/up/down`. Avoid binding plain printable keys without `prefix+` — unsafe (types into terminal otherwise).

## Theme — `[theme]`

```toml
[theme]
name = "catppuccin"
auto_switch = true
light_name = "catppuccin-latte"
dark_name = "catppuccin"

[theme.custom]
sidebar_bg = "#181825"
accent = "#a6e3a1"
```

Colors accept hex, named colors, `rgb(r,g,b)`, or `reset`.

## Sidebar — `[ui.sidebar.agents]`

```toml
[ui.sidebar.agents]
row_gap = 0
rows = [
  ["state_icon", "machine", "workspace", "tab"],
  ["agent"]
]
```

Tokens: `state_icon`, `state_text`, `machine`, `workspace`, `tab`, `pane`, `agent`, `terminal_title`, `$name` (custom metadata). Per-agent overrides via `rows_by_agent`.

## Notifications — `[ui.toast]`

```toml
[ui.toast]
delivery = "herdr"     # "herdr" | "terminal" | "system" | "off"
delay_seconds = 1

[ui.toast.herdr]
position = "bottom-right"
```

## Connecting remote machines

```bash
ssh workbox              # confirm plain SSH works first
herdr machine add workbox
```

Supports Linux/macOS/Windows clients → Linux/macOS/Windows servers. Herdr offers to install/update the remote agent package automatically.

Useful commands: `herdr machine list`, `herdr machine status` (non-interactive reachability check), `herdr machine reconnect <name>` (needs a real interactive terminal), `herdr machine remove/rename/enable/disable <name>`.

## Git worktree workspaces (one tab per task/worker)

```
herdr worktree create --cwd <repo-path> --branch <name> --label <name> --trust-repository
herdr worktree remove --workspace <id> --trust-repository
```

Checks out the branch under `~/.herdr/worktrees/<repo>/<branch>/` and opens it as its own workspace/tab, already focused there. See [`COORDINATOR_WORKER_PATTERN.md`](COORDINATOR_WORKER_PATTERN.md) for why this replaces a custom plugin.

These CLI commands talk to the socket API and only work from a terminal pane **inside** Herdr (or wherever `herdr-core`'s session is reachable) — an external shell gets `server_not_running` even if the app is open.

**Connected machines:** see `desktop/config/machines.local.md` (git-ignored, not pushed — contains real hosts/creds).

## Env vars

| Var | Purpose |
|---|---|
| `HERDR_CONFIG_PATH` | Override config path |
| `HERDR_SESSION` | Named session for CLI |
| `HERDR_LOG` | Log filter, e.g. `herdr=debug` |
| `HERDR_DISABLE_SOUND` | Disable sound |

## Logs

`~/.config/herdr/herdr.log`, `herdr-client.log`, `herdr-server.log` (auto-rotated).
