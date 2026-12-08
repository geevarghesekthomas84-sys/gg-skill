---
name: gg-virtualized-lists-docs
description: Use when writing or updating documentation for long list rendering and scroll restoration.
---

# Document long list rendering and scroll restoration

## What this skill does

Help the intended reader complete a real task involving long list rendering and scroll restoration.

## How to think

Use the implementation as the source of truth. Explain virtualization keeps the focused item reachable in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for long list rendering and scroll restoration against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering keyboard navigation and variable row heights. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint virtualization keeps the focused item reachable.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
