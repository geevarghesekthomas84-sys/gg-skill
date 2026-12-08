---
name: gg-flaky-tests-build
description: Use when implementing a requested change to nondeterministic test diagnosis.
---

# Build nondeterministic test diagnosis

## What this skill does

Implement a complete, narrow change to nondeterministic test diagnosis in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: retries do not hide the underlying race. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for nondeterministic test diagnosis; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if retries do not hide the underlying race were broken. Include seed time and scheduling isolation where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes seed time and scheduling isolation or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
