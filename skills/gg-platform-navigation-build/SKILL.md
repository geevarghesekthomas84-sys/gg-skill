---
name: gg-platform-navigation-build
description: Use when implementing a requested change to back gestures and navigation stacks.
---

# Build back gestures and navigation stacks

## What this skill does

Implement a complete, narrow change to back gestures and navigation stacks in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: back navigation returns to the expected task state. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for back gestures and navigation stacks; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if back navigation returns to the expected task state were broken. Include deep link and repeated back where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes deep link and repeated back or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
