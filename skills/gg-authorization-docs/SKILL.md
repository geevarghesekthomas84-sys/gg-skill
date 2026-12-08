---
name: gg-authorization-docs
description: Use when writing or updating documentation for object-level access decisions.
---

# Document object-level access decisions

## What this skill does

Help the intended reader complete a real task involving object-level access decisions.

## How to think

Use the implementation as the source of truth. Explain ownership is checked on every object operation in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for object-level access decisions against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering cross-account read and write. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint ownership is checked on every object operation.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
