---
name: gg-snapshot-testing-docs
description: Use when writing or updating documentation for maintained expected-output snapshots.
---

# Document maintained expected-output snapshots

## What this skill does

Help the intended reader complete a real task involving maintained expected-output snapshots.

## How to think

Use the implementation as the source of truth. Explain snapshot updates are reviewed for behavioral changes in reader-facing terms rather than repeating internal code comments. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for maintained expected-output snapshots against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering unexpected field and intentional update. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint snapshot updates are reviewed for behavioral changes.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
