# Archive session button

A [Paseo](https://paseo.sh) plugin that adds an **Archive** button above the composer of every agent session. Press it to archive the session you are looking at, instead of going back to the session list in the sidebar.

## Install

```bash
paseo plugin add git:jzk/paseo-archive-session-button
```

Requires Paseo 0.21.5 or later, with plugins enabled on the daemon.

## Settings

Settings > Plugins > Archive session button. Stored per device.

- **Confirm before archiving**: show a Cancel / Archive prompt first. Off by default.
- **Hide while the agent is running**: only show the button when the session is idle. Off by default.

## Development

```bash
npm install
npm run typecheck
paseo plugin install "$(pwd)" --id archive-session-button
paseo plugin reload archive-session-button
```

The plugin is client-only: a composer pill (`addComposerPillItem`) and a settings screen (`addSettingsScreen`), with a device-scoped settings document in `shared/settings.ts`.

## License

MIT
