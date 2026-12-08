---
name: gg-structured-output-build
description: Use when implementing a requested change to model responses constrained to a schema.
---

# Build model responses constrained to a schema

## What this skill does

Implement a complete, narrow change to model responses constrained to a schema in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: invalid output cannot cross the application boundary. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for model responses constrained to a schema; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if invalid output cannot cross the application boundary were broken. Include truncated JSON and extra fields where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes truncated JSON and extra fields or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
