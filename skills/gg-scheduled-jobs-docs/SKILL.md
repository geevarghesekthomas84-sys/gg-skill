---
name: gg-scheduled-jobs-docs
description: Use when writing or updating documentation for time-based background tasks.
---

# Document time-based background tasks

## What this skill does

Help the intended reader complete a real task involving time-based background tasks.

## How to think

Use the implementation as the source of truth. Explain missed or repeated triggers do not corrupt state in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for time-based background tasks against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering delayed and duplicate run. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint missed or repeated triggers do not corrupt state.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
