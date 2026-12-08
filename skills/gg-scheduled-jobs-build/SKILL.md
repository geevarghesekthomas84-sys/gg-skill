---
name: gg-scheduled-jobs-build
description: Use when implementing a requested change to time-based background tasks.
---

# Build time-based background tasks

## What this skill does

Implement a complete, narrow change to time-based background tasks in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: missed or repeated triggers do not corrupt state. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for time-based background tasks; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if missed or repeated triggers do not corrupt state were broken. Include delayed and duplicate run where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes delayed and duplicate run or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
