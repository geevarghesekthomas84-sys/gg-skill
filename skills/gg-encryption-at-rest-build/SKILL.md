---
name: gg-encryption-at-rest-build
description: Use when implementing a requested change to application-level data encryption.
---

# Build application-level data encryption

## What this skill does

Implement a complete, narrow change to application-level data encryption in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: key rotation preserves access to existing ciphertext. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for application-level data encryption; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if key rotation preserves access to existing ciphertext were broken. Include old key and corrupted ciphertext where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes old key and corrupted ciphertext or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
