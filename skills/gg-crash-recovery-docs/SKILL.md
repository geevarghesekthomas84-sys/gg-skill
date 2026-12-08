---
name: gg-crash-recovery-docs
description: Use when writing or updating documentation for recovery after application crashes.
---

# Document recovery after application crashes

## What this skill does

Help the intended reader complete a real task involving recovery after application crashes.

## How to think

Use the implementation as the source of truth. Explain incomplete writes do not become accepted records in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for recovery after application crashes against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering kill during save. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint incomplete writes do not become accepted records.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
