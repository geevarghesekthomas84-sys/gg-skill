---
name: gg-permissions-docs
description: Use when writing or updating documentation for camera location and notification permissions.
---

# Document camera location and notification permissions

## What this skill does

Help the intended reader complete a real task involving camera location and notification permissions.

## How to think

Use the implementation as the source of truth. Explain denial keeps the core task usable in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for camera location and notification permissions against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering denied limited and granted states. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint denial keeps the core task usable.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
