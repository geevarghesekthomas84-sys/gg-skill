---
name: gg-dependency-review-build
description: Use when implementing a requested change to third-party dependency updates.
---

# Build third-party dependency updates

## What this skill does

Implement a complete, narrow change to third-party dependency updates in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: upgrades preserve behavior and use verified advisories. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for third-party dependency updates; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if upgrades preserve behavior and use verified advisories were broken. Include lockfile diff and focused tests where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes lockfile diff and focused tests or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
