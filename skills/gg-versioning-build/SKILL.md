---
name: gg-versioning-build
description: Use when implementing a requested change to compatible API version evolution.
---

# Build compatible API version evolution

## What this skill does

Implement a complete, narrow change to compatible API version evolution in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: old clients keep their documented response contract. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for compatible API version evolution; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if old clients keep their documented response contract were broken. Include old and new client fixtures where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes old and new client fixtures or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
