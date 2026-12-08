---
name: gg-websocket-sessions-plan
description: Use when the user requests a design or implementation plan for stateful WebSocket connections.
---

# Plan stateful WebSocket connections

Inspect the existing entry points, contracts, and tests for stateful WebSocket connections. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: reconnect does not replay privileged actions. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include stale token and reconnect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
