---
name: gg-slo-alerting-build
description: Use when implementing a requested change to user-facing service level alerts.
---

# Build user-facing service level alerts

## What this skill does

Implement a complete, narrow change to user-facing service level alerts in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: alerts trigger on sustained user impact rather than noise. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for user-facing service level alerts; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if alerts trigger on sustained user impact rather than noise were broken. Include burn-rate window and recovery where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes burn-rate window and recovery or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
