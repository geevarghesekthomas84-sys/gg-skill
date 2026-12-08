---
name: gg-empty-states-build
description: Use when implementing a requested change to useful empty search and collection screens.
---

# Build useful empty search and collection screens

## What this skill does

Implement a complete, narrow change to useful empty search and collection screens in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: an empty result never masquerades as a loading failure. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for useful empty search and collection screens; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if an empty result never masquerades as a loading failure were broken. Include zero results and cleared filters where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes zero results and cleared filters or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
