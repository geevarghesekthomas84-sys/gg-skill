---
name: gg-background-sync-build
description: Use when implementing a requested change to mobile synchronization under OS scheduling.
---

# Build mobile synchronization under OS scheduling

## What this skill does

Implement a complete, narrow change to mobile synchronization under OS scheduling in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: interrupted sync resumes without duplicate mutation. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for mobile synchronization under OS scheduling; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if interrupted sync resumes without duplicate mutation were broken. Include app kill and reconnect where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes app kill and reconnect or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
