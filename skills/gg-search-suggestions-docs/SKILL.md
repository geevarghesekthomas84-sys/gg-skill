---
name: gg-search-suggestions-docs
description: Use when writing or updating documentation for asynchronous search suggestions.
---

# Document asynchronous search suggestions

## What this skill does

Help the intended reader complete a real task involving asynchronous search suggestions.

## How to think

Use the implementation as the source of truth. Explain late responses cannot replace newer query results in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for asynchronous search suggestions against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering out-of-order responses and empty query. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint late responses cannot replace newer query results.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
