---
name: gg-safety-evaluations-build
description: Use when implementing a requested change to tests of harmful or out-of-scope model behavior.
---

# Build tests of harmful or out-of-scope model behavior

## What this skill does

Implement a complete, narrow change to tests of harmful or out-of-scope model behavior in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: evaluation records the actual refusal or safe completion. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for tests of harmful or out-of-scope model behavior; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if evaluation records the actual refusal or safe completion were broken. Include adversarial prompt and benign neighbor where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes adversarial prompt and benign neighbor or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
