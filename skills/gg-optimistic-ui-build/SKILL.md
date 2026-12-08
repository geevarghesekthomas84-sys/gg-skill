---
name: gg-optimistic-ui-build
description: Use when implementing a requested change to immediate UI updates before server confirmation.
---

# Build immediate UI updates before server confirmation

## What this skill does

Implement a complete, narrow change to immediate UI updates before server confirmation in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: a failed mutation restores the correct prior state. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for immediate UI updates before server confirmation; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if a failed mutation restores the correct prior state were broken. Include concurrent edits and rejected response where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes concurrent edits and rejected response or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
