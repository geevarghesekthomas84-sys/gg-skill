---
name: gg-accessible-tables-docs
description: Use when writing or updating documentation for semantic data tables and sorting.
---

# Document semantic data tables and sorting

## What this skill does

Help the intended reader complete a real task involving semantic data tables and sorting.

## How to think

Use the implementation as the source of truth. Explain column headers and sort state are exposed to assistive technology in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for semantic data tables and sorting against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering keyboard sort and screen reader labels. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint column headers and sort state are exposed to assistive technology.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
