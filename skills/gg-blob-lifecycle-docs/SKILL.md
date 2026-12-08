---
name: gg-blob-lifecycle-docs
description: Use when writing or updating documentation for object storage references and cleanup.
---

# Document object storage references and cleanup

## What this skill does

Help the intended reader complete a real task involving object storage references and cleanup.

## How to think

Use the implementation as the source of truth. Explain cleanup never deletes a blob still referenced by a record in reader-facing terms rather than repeating internal code comments. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for object storage references and cleanup against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering concurrent detach and retry. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint cleanup never deletes a blob still referenced by a record.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
