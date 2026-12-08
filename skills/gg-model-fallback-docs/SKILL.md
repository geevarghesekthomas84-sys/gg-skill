---
name: gg-model-fallback-docs
description: Use when writing or updating documentation for failover between model providers.
---

# Document failover between model providers

## What this skill does

Help the intended reader complete a real task involving failover between model providers.

## How to think

Use the implementation as the source of truth. Explain fallback preserves the task contract and privacy scope in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for failover between model providers against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering provider outage and incompatible output. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint fallback preserves the task contract and privacy scope.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
