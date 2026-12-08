---
name: gg-media-capture-build
description: Use when implementing a requested change to camera and microphone capture workflows.
---

# Build camera and microphone capture workflows

## What this skill does

Implement a complete, narrow change to camera and microphone capture workflows in the existing project.

## How to think

Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: denied capture permissions leave a usable alternative. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Inspect the working tree, current implementation, callers, tests, and actual project commands.
2. Make the smallest complete change across the necessary boundaries for camera and microphone capture workflows; handle the normal path and the relevant failure path.
3. Add or update a regression check that would fail if denied capture permissions leave a usable alternative were broken. Include permission denial and interrupted capture where applicable.
4. Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.

## Done when

The requested behavior works and a check observes permission denial and interrupted capture or explains why that scenario could not be exercised.

## What to deliver

Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.
