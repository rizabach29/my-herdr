# Coordinator + Worker Pattern (from "Programmer Wajib Punya AI Agent Harness")

Source: [Programmer Zaman Now video](https://www.youtube.com/watch?v=4SwP4-2CL54), reconstructed from two independent community reimplementations (no official Herdr feature covers this):

- [egagofur/herdr-pzn-template](https://github.com/egagofur/herdr-pzn-template) — full system, coordinator named "Rani"
- [ahmadrio/herdr-pzn-theme-bosun-kapal](https://github.com/ahmadrio/herdr-pzn-theme-bosun-kapal) — theme/layout only, lighter

## The pattern

One **coordinator** agent (runs in Herdr, typically Claude Code) manages N **worker** agents:

- Each worker runs in its own `git worktree` on its own branch — isolated from other workers and from the coordinator's own checkout.
- You give the coordinator a task in natural language ("start a worker for X, fix Y"); it spins up a worker.
- Workers can't commit, push, open PRs, or deploy without the coordinator (and ultimately you) approving — a permission-gate hook intercepts those actions.
- Workers that get stuck or have a question surface it to the coordinator's **Inbox** instead of blocking silently.
- A **Kanban** view (queued → in progress → needs decision → done) gives an at-a-glance board across all workers.
- Optional: read-only PR/Issue status from GitHub/GitLab, idle-worker detection (e.g. 15 min), cost/quota tracking per worker.

## Why this needs custom mods, not config

Herdr's stock UI (`tabs`, `sidebar`, `spaces`, etc. — see [`MODS_AND_PLUGINS.md`](MODS_AND_PLUGINS.md)) has no Inbox/Kanban/worker-board concept. Both community projects implement it as:

1. A custom **layout + theme** (like the bundled `win98` one) replacing the default chrome with board/Inbox/Kanban panels.
2. A **plugin or script layer** outside Herdr that manages `git worktree add`, spawns the actual agent CLI per worker, and polls/writes state the mod renders.
3. A **permission-guard hook** that the worker's agent CLI calls before any outbound action (push/PR/deploy), blocking until the coordinator/you approve.

None of this is a single `config.toml` toggle — it's the same mod+plugin system documented in `MODS_AND_PLUGINS.md`, just a much larger custom mod than anything bundled.

## Native alternative: worker-per-worktree without any mod

`herdr worktree` is a built-in CLI, verified working, if you want the worktree-per-task mechanic without any of the UI below:

```
herdr worktree create --cwd <repo-path> --branch <name> --label <name> --trust-repository
herdr worktree remove --workspace <id> --trust-repository
```

Checks out a linked worktree at `~/.herdr/worktrees/<repo-name>/<branch-name>/`, opens it as its own workspace/tab, labeled. No custom mod, no plugin, no third-party installer — rung 2 of the ladder ("native platform feature covers it?") covers the mechanical part on its own.

## Installed: Rani template (egagofur/herdr-pzn-template)

Went further and installed the full third-party template for the actual Inbox/Kanban/guard UI from the video. **This is unaudited third-party code** — reviewed enough to patch two Windows bugs, not a full security audit.

**What it is:** one coordinator tab ("Rani") + N worker tabs, each worker in its own worktree, a board (Inbox/Kanban/PR-Issue panel), and a `guard.py` hook that intercepts `git push`/`gh`/deploy-ish commands and forces an explicit approval instead of letting the agent run them straight.

**Installed with:**
```
git clone https://github.com/egagofur/herdr-pzn-template ~/herdr-pzn-template
cd ~/herdr-pzn-template
python install.py --repo-root "Z:\Project\Experiment" --github
```
Choices made: GitHub only (no GitLab — `glab` not installed), no `--statusline` (avoids clashing with the ponytail plugin's own unconfigured statusline), no Mattermost/Slack adapters (ClickUp was asked for but isn't a built-in adapter — would need a custom one under `rani/adapters/clickup/`, not built).

**Lives outside this repo** (can't be committed, it's in your home dir): `~/rani/` (config + scripts) and `~/.config/herdr-app/mods/rani*` (5 mods) + `layouts/rani.json` + `themes/rani.json`.

### Two Windows bugs found and patched

Upstream is POSIX-only — untested on Windows. Both are one-file fixes, diffs saved in [`rani-windows-patches/`](rani-windows-patches/):

1. **`~/rani/scripts/core.py`** — imports `fcntl` and calls `os.sysconf`, neither exists on Windows. Patched with a `msvcrt`/`ctypes` stdlib shim ([`core.py.diff`](rani-windows-patches/core.py.diff)).
2. **`~/herdr-pzn-template/install.py`** — hardcodes `python3` as the interpreter when generating the `PreToolUse` hook command in `rani-settings.json`/`worker-settings.json`. This machine only has `python` on PATH, so the real guard hook would silently fail to start on every tool call. Patched to use `sys.executable` instead ([`install.py.diff`](rani-windows-patches/install.py.diff)) — correct on any platform, not Windows-specific.

**Both patches get wiped by any future `python install.py` re-run** (it backs up and overwrites locally-modified managed files). Re-apply from the diffs above after every `git pull` + reinstall, until upstream adds Windows support.

### Verification

- `herdr-app check ~/.config/herdr-app/mods/rani` → passed.
- `herdr-app do layout.switch '{"name":"rani"}'` → `{"ok": true}`, `herdr-app status` shows `"layout": "rani"`, `"errors": []`.
- `python -I ~/rani/scripts/forge.py refresh` → pulled real GitHub PRs/issues (`{"prs": 4, "issues": 43, "errors": {}}`).
- `python -I ~/rani/scripts/start.py` → opened the Rani coordinator tab.
- **Guard hook**, tested manually (not via `install.py --doctor` — see below): piped a `PreToolUse`-shaped JSON payload for `git push origin main` into `guard.py` directly → `"permissionDecision": "ask"`, reason "push ke server git". Same for `git status` → passes through silently. Matches intended behavior exactly.

**Known false negative:** `python install.py --doctor` reports `PERLU pengaman aksi keluar bekerja` (guard check failed) even after both patches. Its self-test hardcodes `/bin/sh` via native Windows Python `subprocess.run`, which can never resolve on this platform — that's a bug in the *test harness*, not the guard itself (verified above, manually, with the exact JSON shape and command Claude Code's hook system actually sends). Don't chase this further on Windows; trust the manual verification instead.

### Using it

In the Rani tab: `jalankan worker untuk project <nama repo>` ("run a worker for project X"). To see example data first without real workers: `python -I ~/rani/scripts/demo.py on` (and `off` to clear it). Full command reference in `AGENTS.md`/`README.md` at `~/herdr-pzn-template`.

**Skipped, not installed:** Mattermost/Slack adapters, ClickUp (no built-in adapter), `--statusline` cost tracking, macOS notifications (platform doesn't apply on Windows anyway).
