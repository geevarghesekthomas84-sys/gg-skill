---
name: gg-abuse-detection-build
description: Use when implementing a requested change to identifying abusive account activity.
---

# Build identifying abusive account activity

## What this skill does

Implement a complete, narrow change to identifying abusive account activity in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: legitimate bursts remain distinguishable from sustained abuse. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for identifying abusive account activity; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if legitimate bursts remain distinguishable from sustained abuse were broken. Include burst and distributed attempts where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes burst and distributed attempts or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
