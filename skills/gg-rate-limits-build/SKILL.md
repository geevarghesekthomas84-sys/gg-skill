---
name: gg-rate-limits-build
description: Use when implementing a requested change to per-identity request limits.
---

# Build per-identity request limits

## What this skill does

Implement a complete, narrow change to per-identity request limits in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: one client cannot consume another client's budget. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for per-identity request limits; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if one client cannot consume another client's budget were broken. Include burst reset and concurrent callers where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes burst reset and concurrent callers or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
