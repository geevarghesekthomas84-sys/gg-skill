---
name: gg-protocol-adapters-build
description: Use when implementing a requested change to translation between transport and domain models.
---

# Build translation between transport and domain models

## What this skill does

Implement a complete, narrow change to translation between transport and domain models in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: domain rules stay independent of protocol details. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for translation between transport and domain models; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if domain rules stay independent of protocol details were broken. Include HTTP and queue inputs where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes HTTP and queue inputs or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
