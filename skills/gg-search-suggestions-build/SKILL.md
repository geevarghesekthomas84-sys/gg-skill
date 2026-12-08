---
name: gg-search-suggestions-build
description: Use when implementing a requested change to asynchronous search suggestions.
---

# Build asynchronous search suggestions

## What this skill does

Implement a complete, narrow change to asynchronous search suggestions in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: late responses cannot replace newer query results. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for asynchronous search suggestions; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if late responses cannot replace newer query results were broken. Include out-of-order responses and empty query where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes out-of-order responses and empty query or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
