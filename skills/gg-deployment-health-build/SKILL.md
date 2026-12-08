---
name: gg-deployment-health-build
description: Use when implementing a requested change to post-deploy health verification.
---

# Build post-deploy health verification

## What this skill does

Implement a complete, narrow change to post-deploy health verification in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: health checks reflect user-facing dependencies. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for post-deploy health verification; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if health checks reflect user-facing dependencies were broken. Include dependency outage and recovery where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes dependency outage and recovery or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
