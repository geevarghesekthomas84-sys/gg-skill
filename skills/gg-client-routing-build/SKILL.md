---
name: gg-client-routing-build
description: Use when implementing a requested change to navigation and deep links.
---

# Build navigation and deep links

## What this skill does

Implement a complete, narrow change to navigation and deep links in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: refreshing a deep link restores the intended page. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for navigation and deep links; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if refreshing a deep link restores the intended page were broken. Include direct URL and back navigation where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes direct URL and back navigation or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
