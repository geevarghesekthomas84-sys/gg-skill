---
name: gg-observability-build
description: Use when implementing a requested change to logs metrics and traces for a service.
---

# Build logs metrics and traces for a service

## What this skill does

Implement a complete, narrow change to logs metrics and traces for a service in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: a request can be followed without exposing private data. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for logs metrics and traces for a service; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if a request can be followed without exposing private data were broken. Include trace across a failure where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes trace across a failure or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
