---
name: gg-concurrency-control-build
description: Use when implementing a requested change to concurrent updates to shared state.
---

# Build concurrent updates to shared state

## What this skill does

Implement a complete, narrow change to concurrent updates to shared state in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: lost updates are detected or prevented. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for concurrent updates to shared state; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if lost updates are detected or prevented were broken. Include parallel update collision where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes parallel update collision or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
