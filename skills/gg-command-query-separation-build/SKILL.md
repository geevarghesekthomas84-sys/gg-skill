---
name: gg-command-query-separation-build
description: Use when implementing a requested change to separate read and write models.
---

# Build separate read and write models

## What this skill does

Implement a complete, narrow change to separate read and write models in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: read projections cannot authorize a write alone. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for separate read and write models; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if read projections cannot authorize a write alone were broken. Include stale projection and denied command where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes stale projection and denied command or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
