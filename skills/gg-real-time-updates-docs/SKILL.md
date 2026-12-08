---
name: gg-real-time-updates-docs
description: Use when writing or updating documentation for live UI updates from server events.
---

# Document live UI updates from server events

## What this skill does

Help the intended reader complete a real task involving live UI updates from server events.

## How to think

Use the implementation as the source of truth. Explain duplicate or stale events cannot regress visible state in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for live UI updates from server events against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering reconnect and out-of-order events. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint duplicate or stale events cannot regress visible state.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
