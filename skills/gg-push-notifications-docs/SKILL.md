---
name: gg-push-notifications-docs
description: Use when writing or updating documentation for push delivery and navigation.
---

# Document push delivery and navigation

## What this skill does

Help the intended reader complete a real task involving push delivery and navigation.

## How to think

Use the implementation as the source of truth. Explain duplicate pushes do not create duplicate actions in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for push delivery and navigation against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering permission denied and repeated payload. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint duplicate pushes do not create duplicate actions.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
