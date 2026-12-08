---
name: gg-file-downloads-docs
description: Use when writing or updating documentation for browser download actions and status.
---

# Document browser download actions and status

## What this skill does

Help the intended reader complete a real task involving browser download actions and status.

## How to think

Use the implementation as the source of truth. Explain failed downloads are visible and retriable in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for browser download actions and status against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering expired link and interrupted transfer. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint failed downloads are visible and retriable.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
