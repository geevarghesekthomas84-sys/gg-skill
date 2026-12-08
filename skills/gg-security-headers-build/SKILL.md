---
name: gg-security-headers-build
description: Use when implementing a requested change to HTTP response hardening headers.
---

# Build HTTP response hardening headers

## What this skill does

Implement a complete, narrow change to HTTP response hardening headers in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: sensitive responses cannot be cached by shared intermediaries. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for HTTP response hardening headers; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if sensitive responses cannot be cached by shared intermediaries were broken. Include redirect and authenticated page where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes redirect and authenticated page or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
