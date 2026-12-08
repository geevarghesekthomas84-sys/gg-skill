---
name: gg-contract-tests-docs
description: Use when writing or updating documentation for consumer and provider contracts.
---

# Document consumer and provider contracts

## What this skill does

Help the intended reader complete a real task involving consumer and provider contracts.

## How to think

Use the implementation as the source of truth. Explain both sides agree on required fields and error behavior in reader-facing terms rather than repeating internal code comments. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for consumer and provider contracts against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering old and new schema fixtures. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint both sides agree on required fields and error behavior.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
