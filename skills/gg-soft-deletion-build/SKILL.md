---
name: gg-soft-deletion-build
description: Use when implementing a requested change to logical deletion and restoration.
---

# Build logical deletion and restoration

## What this skill does

Implement a complete, narrow change to logical deletion and restoration in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: deleted records stay excluded from ordinary reads. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for logical deletion and restoration; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if deleted records stay excluded from ordinary reads were broken. Include restore and unique-key reuse where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes restore and unique-key reuse or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
