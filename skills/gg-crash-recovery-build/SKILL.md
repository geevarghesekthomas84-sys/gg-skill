---
name: gg-crash-recovery-build
description: Use when implementing a requested change to recovery after application crashes.
---

# Build recovery after application crashes

## What this skill does

Implement a complete, narrow change to recovery after application crashes in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: incomplete writes do not become accepted records. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for recovery after application crashes; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if incomplete writes do not become accepted records were broken. Include kill during save where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes kill during save or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
