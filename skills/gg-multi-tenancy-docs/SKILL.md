---
name: gg-multi-tenancy-docs
description: Use when writing or updating documentation for tenant isolation in data and caches.
---

# Document tenant isolation in data and caches

## What this skill does

Help the intended reader complete a real task involving tenant isolation in data and caches.

## How to think

Use the implementation as the source of truth. Explain tenant identity scopes every read write and cache key in reader-facing terms rather than repeating internal code comments. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for tenant isolation in data and caches against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering cross-tenant request matrix. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint tenant identity scopes every read write and cache key.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
