---
name: gg-read-replicas-docs
description: Use when writing or updating documentation for replica-backed reads after writes.
---

# Document replica-backed reads after writes

## What this skill does

Help the intended reader complete a real task involving replica-backed reads after writes.

## How to think

Use the implementation as the source of truth. Explain read-after-write flows do not silently show stale state in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for replica-backed reads after writes against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering replica lag and failover. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint read-after-write flows do not silently show stale state.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
