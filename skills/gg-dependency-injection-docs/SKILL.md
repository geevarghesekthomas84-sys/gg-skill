---
name: gg-dependency-injection-docs
description: Use when writing or updating documentation for replaceable external dependencies.
---

# Document replaceable external dependencies

## What this skill does

Help the intended reader complete a real task involving replaceable external dependencies.

## How to think

Use the implementation as the source of truth. Explain production wiring and test wiring share one contract in reader-facing terms rather than repeating internal code comments. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for replaceable external dependencies against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering startup and fake implementation. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint production wiring and test wiring share one contract.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
