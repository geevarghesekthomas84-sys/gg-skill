---
name: gg-security-regression-tests-build
description: Use when implementing a requested change to tests for fixed authorization defects.
---

# Build tests for fixed authorization defects

## What this skill does

Implement a complete, narrow change to tests for fixed authorization defects in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: a test proves the previous exploit no longer works. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for tests for fixed authorization defects; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if a test proves the previous exploit no longer works were broken. Include cross-identity request and permitted request where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes cross-identity request and permitted request or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
