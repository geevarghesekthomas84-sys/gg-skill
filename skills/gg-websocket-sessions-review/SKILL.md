---
name: gg-websocket-sessions-review
description: Use for a read-only code review of changes to stateful WebSocket connections.
---

# Review stateful WebSocket connections

Establish the diff base and trace changed code for stateful WebSocket connections through callers and tests. Look for a concrete input or state that violates this invariant: reconnect does not replay privileged actions. Verify that existing guards do not already handle it.

Prioritize findings that affect stale token and reconnect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
