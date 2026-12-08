---
name: gg-evaluation-datasets-build
description: Use when implementing a requested change to versioned datasets for agent evaluation.
---

# Build versioned datasets for agent evaluation

## What this skill does

Implement a complete, narrow change to versioned datasets for agent evaluation in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: evaluation examples remain reproducible and uncontaminated. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for versioned datasets for agent evaluation; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if evaluation examples remain reproducible and uncontaminated were broken. Include seed replay and held-out case where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes seed replay and held-out case or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
