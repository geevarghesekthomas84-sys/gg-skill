---
name: gg-websocket-sessions-docs
description: Use when writing or updating documentation for stateful WebSocket connections.
---

# Document stateful WebSocket connections

Identify the reader and the task they need to complete with stateful WebSocket connections. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: reconnect does not replay privileged actions.

Provide a minimal example and a troubleshooting case covering stale token and reconnect. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
