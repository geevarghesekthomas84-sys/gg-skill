---
name: gg-websocket-sessions-test
description: Use when adding or evaluating automated tests for stateful WebSocket connections.
---

# Test stateful WebSocket connections

Identify the public behavior of stateful WebSocket connections and the project's actual test runner. Build cases that can fail when this invariant breaks: reconnect does not replay privileged actions. Include stale token and reconnect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
