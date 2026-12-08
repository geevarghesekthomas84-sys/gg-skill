---
name: gg-local-database-migrations-docs
description: Use when writing or updating documentation for on-device schema upgrades.
---

# Document on-device schema upgrades

## What this skill does

Help the intended reader complete a real task involving on-device schema upgrades.

## How to think

Use the implementation as the source of truth. Explain failed migration leaves recoverable user data in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for on-device schema upgrades against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering low storage and interrupted upgrade. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint failed migration leaves recoverable user data.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
