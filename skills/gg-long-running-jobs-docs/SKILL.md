---
name: gg-long-running-jobs-docs
description: Use when writing or updating documentation for asynchronous job status APIs.
---

# Document asynchronous job status APIs

## What this skill does

Help the intended reader complete a real task involving asynchronous job status APIs.

## How to think

Use the implementation as the source of truth. Explain clients can distinguish queued running failed and complete in reader-facing terms rather than repeating internal code comments. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for asynchronous job status APIs against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering polling and retry after failure. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint clients can distinguish queued running failed and complete.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
