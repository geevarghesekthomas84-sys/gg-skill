---
name: gg-supply-chain-provenance-build
description: Use when implementing a requested change to artifact origin and build attestations.
---

# Build artifact origin and build attestations

## What this skill does

Implement a complete, narrow change to artifact origin and build attestations in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: published artifact traces to the reviewed source commit. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for artifact origin and build attestations; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if published artifact traces to the reviewed source commit were broken. Include mismatched digest and unsigned artifact where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes mismatched digest and unsigned artifact or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
