---
name: gg-data-contracts-build
description: Use when implementing a requested change to shared schemas between producers and consumers.
---

# Build shared schemas between producers and consumers

## What this skill does

Implement a complete, narrow change to shared schemas between producers and consumers in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: breaking field changes are detected before deployment. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for shared schemas between producers and consumers; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if breaking field changes are detected before deployment were broken. Include old consumer and missing field where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes old consumer and missing field or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
