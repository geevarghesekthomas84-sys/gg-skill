---
name: gg-authentication-build
description: Use when implementing a requested change to session establishment and renewal.
---

# Build session establishment and renewal

## What this skill does

Implement a complete, narrow change to session establishment and renewal in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: expired or revoked credentials cannot create a valid session. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for session establishment and renewal; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if expired or revoked credentials cannot create a valid session were broken. Include expiry logout and replay where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes expiry logout and replay or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
