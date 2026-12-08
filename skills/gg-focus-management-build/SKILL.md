---
name: gg-focus-management-build
description: Use when implementing a requested change to focus after dialogs and route changes.
---

# Build focus after dialogs and route changes

## What this skill does

Implement a complete, narrow change to focus after dialogs and route changes in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: focus returns to the invoking control when a dialog closes. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for focus after dialogs and route changes; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if focus returns to the invoking control when a dialog closes were broken. Include open close and Escape paths where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes open close and Escape paths or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
