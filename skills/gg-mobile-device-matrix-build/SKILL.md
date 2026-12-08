---
name: gg-mobile-device-matrix-build
description: Use when implementing a requested change to tests across device capabilities.
---

# Build tests across device capabilities

## What this skill does

Implement a complete, narrow change to tests across device capabilities in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: critical flows work on the minimum supported device. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for tests across device capabilities; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if critical flows work on the minimum supported device were broken. Include low memory and denied permission where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes low memory and denied permission or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
