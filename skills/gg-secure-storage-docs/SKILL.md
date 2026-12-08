---
name: gg-secure-storage-docs
description: Use when writing or updating documentation for mobile credential persistence.
---

# Document mobile credential persistence

## What this skill does

Help the intended reader complete a real task involving mobile credential persistence.

## How to think

Use the implementation as the source of truth. Explain credentials are not stored in ordinary preferences in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for mobile credential persistence against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering logout reinstall and backup. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint credentials are not stored in ordinary preferences.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
