---
name: gg-infrastructure-drift-build
description: Use when implementing a requested change to deployed infrastructure versus declared state.
---

# Build deployed infrastructure versus declared state

## What this skill does

Implement a complete, narrow change to deployed infrastructure versus declared state in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: unreviewed drift is detected before apply. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for deployed infrastructure versus declared state; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if unreviewed drift is detected before apply were broken. Include manual change and plan output where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes manual change and plan output or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
