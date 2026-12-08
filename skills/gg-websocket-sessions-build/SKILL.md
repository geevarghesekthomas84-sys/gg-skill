---
name: gg-websocket-sessions-build
description: Use when implementing a requested change to stateful WebSocket connections.
---

# Build stateful WebSocket connections

Trace the current path for stateful WebSocket connections from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: reconnect does not replay privileged actions.

Cover the relevant normal and failure paths, including stale token and reconnect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
