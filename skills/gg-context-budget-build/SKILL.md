---
name: gg-context-budget-build
description: Use when implementing a requested change to selection of relevant context for a task.
---

# Build selection of relevant context for a task

## What this skill does

Implement a complete, narrow change to selection of relevant context for a task in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: critical instructions and evidence survive truncation. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for selection of relevant context for a task; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if critical instructions and evidence survive truncation were broken. Include long history and large attachment where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes long history and large attachment or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
