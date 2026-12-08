---
name: gg-file-uploads-build
description: Use when implementing a requested change to streamed upload validation.
---

# Build streamed upload validation

## What this skill does

Implement a complete, narrow change to streamed upload validation in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: untrusted filenames never determine filesystem paths. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for streamed upload validation; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if untrusted filenames never determine filesystem paths were broken. Include oversized file and path-like name where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes oversized file and path-like name or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
