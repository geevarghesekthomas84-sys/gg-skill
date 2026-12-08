---
name: gg-audit-logging-build
description: Use when implementing a requested change to security event records.
---

# Build security event records

## What this skill does

Implement a complete, narrow change to security event records in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: events identify action and actor without storing secrets. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for security event records; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if events identify action and actor without storing secrets were broken. Include failed login and permission denial where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes failed login and permission denial or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
