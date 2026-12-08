---
name: gg-model-fallback-build
description: Use when implementing a requested change to failover between model providers.
---

# Build failover between model providers

## What this skill does

Implement a complete, narrow change to failover between model providers in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: fallback preserves the task contract and privacy scope. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for failover between model providers; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if fallback preserves the task contract and privacy scope were broken. Include provider outage and incompatible output where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes provider outage and incompatible output or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
