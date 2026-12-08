---
name: gg-websocket-sessions-debug
description: Use when diagnosing an error or regression in stateful WebSocket connections.
---

# Debug stateful WebSocket connections

Capture expected and actual behavior for stateful WebSocket connections. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: reconnect does not replay privileged actions. Include stale token and reconnect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
