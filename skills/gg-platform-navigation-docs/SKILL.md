---
name: gg-platform-navigation-docs
description: Use when writing or updating documentation for back gestures and navigation stacks.
---

# Document back gestures and navigation stacks

## What this skill does

Help the intended reader complete a real task involving back gestures and navigation stacks.

## How to think

Use the implementation as the source of truth. Explain back navigation returns to the expected task state in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for back gestures and navigation stacks against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering deep link and repeated back. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint back navigation returns to the expected task state.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
