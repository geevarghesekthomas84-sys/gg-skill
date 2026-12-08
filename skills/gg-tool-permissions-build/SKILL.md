---
name: gg-tool-permissions-build
description: Use when implementing a requested change to approval boundaries for agent actions.
---

# Build approval boundaries for agent actions

## What this skill does

Implement a complete, narrow change to approval boundaries for agent actions in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: tool calls execute only within granted scope. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for approval boundaries for agent actions; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if tool calls execute only within granted scope were broken. Include read-only task and denied write where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes read-only task and denied write or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
