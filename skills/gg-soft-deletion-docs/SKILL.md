---
name: gg-soft-deletion-docs
description: Use when writing or updating documentation for logical deletion and restoration.
---

# Document logical deletion and restoration

## What this skill does

Help the intended reader complete a real task involving logical deletion and restoration.

## How to think

Use the implementation as the source of truth. Explain deleted records stay excluded from ordinary reads in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for logical deletion and restoration against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering restore and unique-key reuse. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint deleted records stay excluded from ordinary reads.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
