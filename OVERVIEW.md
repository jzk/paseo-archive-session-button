Adds an Archive button above the composer of every agent session. Pressing it archives that session, the same action as the archive button on a row in the sidebar session list.

The button is a composer pill, so it sits in the same track as Tasks and Subagents. A failure appears as a toast.

Settings, under Settings > Plugins, are stored on this device:

- Confirm before archiving: opens a small Cancel and Archive prompt instead of archiving at once. Off by default.
- Hide while the agent is running: shows the button only when the session is idle. Off by default.

The plugin reads only whether a session is running, to support the hide option, and sends nothing outside Paseo. It needs Paseo 0.21.5 or later.
