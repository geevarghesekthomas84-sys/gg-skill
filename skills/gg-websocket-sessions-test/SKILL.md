---
name: gg-websocket-sessions-test
description: Use when adding or evaluating automated tests for stateful WebSocket connections.
---

# Test stateful WebSocket connections

## What this skill does

Create tests that detect a meaningful failure in stateful WebSocket connections.

## How to think

Assert public behavior rather than private call order. A useful test must fail when reconnect does not replay privileged actions breaks. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and stale token and reconnect; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of reconnect does not replay privileged actions and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
