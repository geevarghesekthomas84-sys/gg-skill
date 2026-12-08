---
name: gg-cryptographic-key-rotation-build
description: Use when implementing a requested change to operational rotation of signing and encryption keys.
---

# Build operational rotation of signing and encryption keys

## What this skill does

Implement a complete, narrow change to operational rotation of signing and encryption keys in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: old data remains verifiable during the intended overlap. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for operational rotation of signing and encryption keys; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if old data remains verifiable during the intended overlap were broken. Include new key and retired key where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes new key and retired key or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
