---
name: gg-data-quality-checks-docs
description: Use when writing or updating documentation for checks on incoming datasets.
---

# Document checks on incoming datasets

## What this skill does

Help the intended reader complete a real task involving checks on incoming datasets.

## How to think

Use the implementation as the source of truth. Explain rejected data is traceable to its source row in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for checks on incoming datasets against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering null key and distribution shift. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint rejected data is traceable to its source row.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
