---
name: gg-screen-reader-build
description: Use when implementing a requested change to mobile accessibility semantics.
---

# Build mobile accessibility semantics

## What this skill does

Implement a complete, narrow change to mobile accessibility semantics in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: controls expose name role and state. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for mobile accessibility semantics; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if controls expose name role and state were broken. Include platform screen reader traversal where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes platform screen reader traversal or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
