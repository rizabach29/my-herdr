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

## If building this later

Smallest version that captures the idea, without adopting either full third-party repo:

- `git worktree add ../work-<name> -b feature/<name>` per task instead of a shared checkout.
- A tiny wrapper script workers call for push/PR/deploy that just prompts you (or posts to a Herdr toast/notification) before running the real command — the "guard" concept, minus Slack/Mattermost/Kanban.
- Skip the custom theme/Kanban UI at first — plain Herdr tabs (one per worktree) already show per-agent status via the sidebar tokens in `SETUP.md`.

Revisit the two repos above only if the plain-tabs version proves too manual.
