---
name: gg-client-retries-build
description: Use when implementing a requested change to outbound API retries and backoff.
---

# Build outbound API retries and backoff

## What this skill does

Implement a complete, narrow change to outbound API retries and backoff in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: retries occur only for operations safe to repeat. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for outbound API retries and backoff; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if retries occur only for operations safe to repeat were broken. Include rate limit and non-idempotent write where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes rate limit and non-idempotent write or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
