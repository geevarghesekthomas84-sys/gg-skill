---
name: gg-security-regression-tests-docs
description: Use when writing or updating documentation for tests for fixed authorization defects.
---

# Document tests for fixed authorization defects

## What this skill does

Help the intended reader complete a real task involving tests for fixed authorization defects.

## How to think

Use the implementation as the source of truth. Explain a test proves the previous exploit no longer works in reader-facing terms rather than repeating internal code comments. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for tests for fixed authorization defects against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering cross-identity request and permitted request. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint a test proves the previous exploit no longer works.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
