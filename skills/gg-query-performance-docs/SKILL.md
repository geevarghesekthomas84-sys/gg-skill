---
name: gg-query-performance-docs
description: Use when writing or updating documentation for query plans for high-volume reads.
---

# Document query plans for high-volume reads

## What this skill does

Help the intended reader complete a real task involving query plans for high-volume reads.

## How to think

Use the implementation as the source of truth. Explain performance work preserves returned records and ordering in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for query plans for high-volume reads against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering plan and result comparison. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint performance work preserves returned records and ordering.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
