---
name: gg-mutation-testing-docs
description: Use when writing or updating documentation for verification that assertions catch regressions.
---

# Document verification that assertions catch regressions

## What this skill does

Help the intended reader complete a real task involving verification that assertions catch regressions.

## How to think

Use the implementation as the source of truth. Explain surviving mutations are inspected before claiming coverage in reader-facing terms rather than repeating internal code comments. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for verification that assertions catch regressions against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering changed branch and surviving mutant. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint surviving mutations are inspected before claiming coverage.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
