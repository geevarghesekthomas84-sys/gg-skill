---
name: gg-form-autosave-build
description: Use when implementing a requested change to draft form persistence across navigation.
---

# Build draft form persistence across navigation

## What this skill does

Implement a complete, narrow change to draft form persistence across navigation in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: an older save cannot overwrite a newer draft. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for draft form persistence across navigation; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if an older save cannot overwrite a newer draft were broken. Include rapid edits and offline retry where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes rapid edits and offline retry or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
