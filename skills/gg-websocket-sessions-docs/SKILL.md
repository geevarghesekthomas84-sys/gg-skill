---
name: gg-websocket-sessions-docs
description: Use when writing or updating documentation for stateful WebSocket connections.
---

# Document stateful WebSocket connections

## What this skill does

Help the intended reader complete a real task involving stateful WebSocket connections.

## How to think

Use the implementation as the source of truth. Explain reconnect does not replay privileged actions in reader-facing terms rather than repeating internal code comments. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for stateful WebSocket connections against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering stale token and reconnect. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint reconnect does not replay privileged actions.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
