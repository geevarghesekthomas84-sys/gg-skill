---
name: gg-partition-management-docs
description: Use when writing or updating documentation for table partition creation and pruning.
---

# Document table partition creation and pruning

## What this skill does

Help the intended reader complete a real task involving table partition creation and pruning.

## How to think

Use the implementation as the source of truth. Explain boundary records land in a queryable partition in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for table partition creation and pruning against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering month rollover and missing partition. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint boundary records land in a queryable partition.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
