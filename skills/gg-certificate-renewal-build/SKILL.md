---
name: gg-certificate-renewal-build
description: Use when implementing a requested change to TLS certificate expiry and replacement.
---

# Build TLS certificate expiry and replacement

## What this skill does

Implement a complete, narrow change to TLS certificate expiry and replacement in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: certificate rotation completes before expiry. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for TLS certificate expiry and replacement; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if certificate rotation completes before expiry were broken. Include renewal failure and chain validation where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes renewal failure and chain validation or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
