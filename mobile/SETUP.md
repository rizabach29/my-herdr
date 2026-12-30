# Herdr Mobile Setup

Platforms: iPhone, iPad, Android — via App Store / Google Play.

The mobile app is a client only; it doesn't run agents itself. It connects to a **`herdr-core`** server (the same one a desktop install runs), which keeps agents alive independently of any connected client.

## Prerequisites

- `herdr-core` already running somewhere reachable from the phone — on your desktop machine, a home server, or a cloud box. Set this up first via [`../desktop/SETUP.md`](../desktop/SETUP.md).
- Network path from phone to that machine: same LAN, or [Tailscale](https://tailscale.com) for remote access (Herdr's docs call out Tailscale/SSH as the supported remote-access path for desktop machine connections — same applies here).

## Connecting the app

> Herdr's public docs don't detail the mobile pairing flow yet. Fill in once confirmed from the app itself:

- [ ] Server address / pairing method used (QR code? manual host:port? account login?)
- [ ] Any auth token location on the `herdr-core` side
- [ ] Whether mobile reads/writes `config.toml` or has its own settings screen

## Notes

- Keybindings/theme config (`[keys]`, `[theme]` in `config.toml`) is desktop-terminal-specific — doesn't apply to the mobile UI.
- **Mods and plugins are desktop-only** — not supported on mobile at all. See [`../desktop/MODS_AND_PLUGINS.md`](../desktop/MODS_AND_PLUGINS.md).
- If mobile exposes its own display/notification prefs, record them here once set.
