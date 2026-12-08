---
name: gg-local-database-migrations-build
description: Use when implementing a requested change to on-device schema upgrades.
---

# Build on-device schema upgrades

## What this skill does

Implement a complete, narrow change to on-device schema upgrades in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: failed migration leaves recoverable user data. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for on-device schema upgrades; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if failed migration leaves recoverable user data were broken. Include low storage and interrupted upgrade where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes low storage and interrupted upgrade or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
