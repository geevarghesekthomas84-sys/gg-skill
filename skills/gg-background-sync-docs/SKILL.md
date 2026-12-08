---
name: gg-background-sync-docs
description: Use when writing or updating documentation for mobile synchronization under OS scheduling.
---

# Document mobile synchronization under OS scheduling

## What this skill does

Help the intended reader complete a real task involving mobile synchronization under OS scheduling.

## How to think

Use the implementation as the source of truth. Explain interrupted sync resumes without duplicate mutation in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for mobile synchronization under OS scheduling against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering app kill and reconnect. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint interrupted sync resumes without duplicate mutation.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
