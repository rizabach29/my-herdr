# Coordinator + Worker Pattern (from "Programmer Wajib Punya AI Agent Harness")

Reference notes only — nothing here is installed. Source: [Programmer Zaman Now video](https://www.youtube.com/watch?v=4SwP4-2CL54), reconstructed from two independent community reimplementations (no official Herdr feature covers this):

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

## Implemented: worker-per-worktree (native, no plugin)

Turns out `herdr worktree` is already a built-in CLI, verified working:

```
herdr worktree create --cwd <repo-path> --branch <name> --label <name> --trust-repository
```

What it actually does (observed): checks out a linked worktree at `~/.herdr/worktrees/<repo-name>/<branch-name>/` (not next to the repo), creates a new **workspace** (Herdr's tab group) with that path as its cwd, opens one terminal pane there already focused on it, and labels the workspace/sidebar entry with `--label`. That workspace gets its own numeric ID (`--workspace <id>` to target it later).

Cleanup:

```
herdr worktree remove --workspace <id> --trust-repository
```

So "start a worker" from the video, reduced to what's actually needed: run that one command per task, in a new tab if you want the coordinator free, or straight from the coordinator's own pane. No custom mod, no plugin, no third-party installer — this is why rung 2 of the ladder ("native platform feature covers it?") was right to check before building anything.

**Not implemented (skipped, no native equivalent):** Inbox, Kanban board, idle-worker detection, cost tracking, PR/Issue read-only panel. These would need the custom mod/plugin layer described above. Add if plain tabs + sidebar status (already covered in `SETUP.md`) prove too manual in practice.

**Not implemented (skipped, redundant):** the "permission-guard" for push/PR/deploy. Claude Code's own permission system already prompts before any Bash command (`git push`, `gh pr create`, etc.) unless explicitly allow-listed — building a separate guard script would duplicate that. Only worth adding if workers run under a different agent/tool that lacks this.
