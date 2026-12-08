---
name: gg-webhooks-build
description: Use when implementing a requested change to incoming webhook processing.
---

# Build incoming webhook processing

## What this skill does

Implement a complete, narrow change to incoming webhook processing in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: unverified or duplicate deliveries do not mutate state. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for incoming webhook processing; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if unverified or duplicate deliveries do not mutate state were broken. Include bad signature and duplicate delivery where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes bad signature and duplicate delivery or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
