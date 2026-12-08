---
name: gg-rate-limits-docs
description: Use when writing or updating documentation for per-identity request limits.
---

# Document per-identity request limits

## What this skill does

Help the intended reader complete a real task involving per-identity request limits.

## How to think

Use the implementation as the source of truth. Explain one client cannot consume another client's budget in reader-facing terms rather than repeating internal code comments. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for per-identity request limits against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering burst reset and concurrent callers. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint one client cannot consume another client's budget.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
