---
name: gg-virtualized-lists-build
description: Use when implementing a requested change to long list rendering and scroll restoration.
---

# Build long list rendering and scroll restoration

## What this skill does

Implement a complete, narrow change to long list rendering and scroll restoration in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: virtualization keeps the focused item reachable. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for long list rendering and scroll restoration; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if virtualization keeps the focused item reachable were broken. Include keyboard navigation and variable row heights where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes keyboard navigation and variable row heights or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
