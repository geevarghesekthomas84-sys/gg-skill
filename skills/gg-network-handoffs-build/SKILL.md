---
name: gg-network-handoffs-build
description: Use when implementing a requested change to connectivity changes between networks.
---

# Build connectivity changes between networks

## What this skill does

Implement a complete, narrow change to connectivity changes between networks in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: in-flight writes are resolved before retry. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for connectivity changes between networks; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if in-flight writes are resolved before retry were broken. Include Wi-Fi to cellular transition where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes Wi-Fi to cellular transition or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
