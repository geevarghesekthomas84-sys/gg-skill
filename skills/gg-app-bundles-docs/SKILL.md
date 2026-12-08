---
name: gg-app-bundles-docs
description: Use when writing or updating documentation for mobile package size and delivery.
---

# Document mobile package size and delivery

## What this skill does

Help the intended reader complete a real task involving mobile package size and delivery.

## How to think

Use the implementation as the source of truth. Explain optional assets do not block first-use flow in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for mobile package size and delivery against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering fresh install and on-demand asset failure. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint optional assets do not block first-use flow.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
