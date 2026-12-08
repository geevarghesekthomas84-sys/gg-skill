---
name: gg-unique-constraints-build
description: Use when implementing a requested change to database uniqueness for business keys.
---

# Build database uniqueness for business keys

## What this skill does

Implement a complete, narrow change to database uniqueness for business keys in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: concurrent writers cannot create duplicate logical records. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for database uniqueness for business keys; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if concurrent writers cannot create duplicate logical records were broken. Include parallel create attempts where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes parallel create attempts or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
