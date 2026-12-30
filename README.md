# My Herdr Setup

Personal config notes for [Herdr](https://herdr.dev) — an app for running coding agents.

- [`desktop/SETUP.md`](desktop/SETUP.md) — install, bootstrap on a new machine, `config.toml` reference, remote machines.
- [`desktop/config/config.toml`](desktop/config/config.toml) — versioned source of truth for the live config; copy it into place rather than editing the installed file directly.
- [`desktop/MODS_AND_PLUGINS.md`](desktop/MODS_AND_PLUGINS.md) — installed mods/plugins (desktop only).
- [`desktop/linux/`](desktop/linux/README.md) — Linux (herdr-app) power setup: shortcuts, quick actions (lazygit/lazydocker/lazysql/terminal-browser), button bar, install script.
- [`mobile/SETUP.md`](mobile/SETUP.md) — iOS/Android app setup, connecting to `herdr-core`.
- [`desktop/COORDINATOR_WORKER_PATTERN.md`](desktop/COORDINATOR_WORKER_PATTERN.md) — coordinator+worker-swarm pattern from the PZN video. The `rani` template (third-party) is installed; includes two Windows compatibility patches needed to make it actually run.
- [`desktop/rani-windows-patches/`](desktop/rani-windows-patches/) — diffs for the Windows fixes, re-apply after any `herdr-pzn-template` update.

Both clients talk to the same `herdr-core` server, which keeps agents running independently of any open window.
