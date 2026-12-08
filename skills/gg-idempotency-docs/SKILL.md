---
name: gg-idempotency-docs
description: Use when writing or updating documentation for idempotent write endpoints.
---

# Document idempotent write endpoints

## What this skill does

Help the intended reader complete a real task involving idempotent write endpoints.

## How to think

Use the implementation as the source of truth. Explain repeated keys do not duplicate side effects in reader-facing terms rather than repeating internal code comments. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for idempotent write endpoints against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering retry the same request. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint repeated keys do not duplicate side effects.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
