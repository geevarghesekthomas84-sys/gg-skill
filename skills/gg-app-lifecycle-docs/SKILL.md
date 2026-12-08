---
name: gg-app-lifecycle-docs
description: Use when writing or updating documentation for pause resume and process restoration.
---

# Document pause resume and process restoration

## What this skill does

Help the intended reader complete a real task involving pause resume and process restoration.

## How to think

Use the implementation as the source of truth. Explain unsaved user state survives lifecycle interruption in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for pause resume and process restoration against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering background and process restart. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint unsaved user state survives lifecycle interruption.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
