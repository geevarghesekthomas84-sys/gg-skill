---
name: gg-error-boundaries-build
description: Use when implementing a requested change to component failures and recovery UI.
---

# Build component failures and recovery UI

## What this skill does

Implement a complete, narrow change to component failures and recovery UI in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: an error in one region does not erase unrelated work. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for component failures and recovery UI; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if an error in one region does not erase unrelated work were broken. Include throwing child and retry where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes throwing child and retry or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
