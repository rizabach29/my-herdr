# My Herdr Setup

Personal config notes for [Herdr](https://herdr.dev) — an app for running coding agents.

- [`desktop/SETUP.md`](desktop/SETUP.md) — install, bootstrap on a new machine, `config.toml` reference, remote machines.
- [`desktop/config/config.toml`](desktop/config/config.toml) — versioned source of truth for the live config; copy it into place rather than editing the installed file directly.
- [`desktop/MODS_AND_PLUGINS.md`](desktop/MODS_AND_PLUGINS.md) — installed mods/plugins (desktop only).
- [`mobile/SETUP.md`](mobile/SETUP.md) — iOS/Android app setup, connecting to `herdr-core`.
- [`desktop/COORDINATOR_WORKER_PATTERN.md`](desktop/COORDINATOR_WORKER_PATTERN.md) — notes on the coordinator+worker-swarm pattern from the PZN video (reference only, nothing installed).

Both clients talk to the same `herdr-core` server, which keeps agents running independently of any open window.
