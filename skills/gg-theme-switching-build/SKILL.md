---
name: gg-theme-switching-build
description: Use when implementing a requested change to light dark and high-contrast themes.
---

# Build light dark and high-contrast themes

## What this skill does

Implement a complete, narrow change to light dark and high-contrast themes in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: stored theme choice does not cause unreadable content. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for light dark and high-contrast themes; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if stored theme choice does not cause unreadable content were broken. Include first paint and system preference change where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes first paint and system preference change or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
