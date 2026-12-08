---
name: gg-hallucination-checks-build
description: Use when implementing a requested change to verification of generated factual claims.
---

# Build verification of generated factual claims

## What this skill does

Implement a complete, narrow change to verification of generated factual claims in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: unsupported claims are flagged before publication. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for verification of generated factual claims; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if unsupported claims are flagged before publication were broken. Include missing citation and contradicted source where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes missing citation and contradicted source or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
