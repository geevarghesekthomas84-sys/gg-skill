---
name: gg-keyboard-navigation-build
description: Use when implementing a requested change to keyboard navigation across interactive controls.
---

# Build keyboard navigation across interactive controls

## What this skill does

Implement a complete, narrow change to keyboard navigation across interactive controls in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: focus order follows the visible task flow. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for keyboard navigation across interactive controls; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if focus order follows the visible task flow were broken. Include Tab and Shift+Tab paths where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes Tab and Shift+Tab paths or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
