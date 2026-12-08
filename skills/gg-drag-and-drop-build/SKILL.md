---
name: gg-drag-and-drop-build
description: Use when implementing a requested change to pointer and keyboard reordering.
---

# Build pointer and keyboard reordering

## What this skill does

Implement a complete, narrow change to pointer and keyboard reordering in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: reordering remains possible without a pointer. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for pointer and keyboard reordering; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if reordering remains possible without a pointer were broken. Include keyboard move and canceled drag where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes keyboard move and canceled drag or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
