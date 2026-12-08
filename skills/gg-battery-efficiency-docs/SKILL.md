---
name: gg-battery-efficiency-docs
description: Use when writing or updating documentation for background work and battery use.
---

# Document background work and battery use

## What this skill does

Help the intended reader complete a real task involving background work and battery use.

## How to think

Use the implementation as the source of truth. Explain background polling stops when no longer needed in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for background work and battery use against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering foreground background transition. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint background polling stops when no longer needed.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
