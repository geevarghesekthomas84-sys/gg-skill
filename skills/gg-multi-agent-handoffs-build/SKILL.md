---
name: gg-multi-agent-handoffs-build
description: Use when implementing a requested change to transfer of work between specialized agents.
---

# Build transfer of work between specialized agents

## What this skill does

Implement a complete, narrow change to transfer of work between specialized agents in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: handoffs preserve task constraints and evidence. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for transfer of work between specialized agents; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if handoffs preserve task constraints and evidence were broken. Include partial result and conflicting conclusion where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes partial result and conflicting conclusion or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
