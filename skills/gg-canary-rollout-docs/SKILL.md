---
name: gg-canary-rollout-docs
description: Use when writing or updating documentation for progressive deployment to small cohorts.
---

# Document progressive deployment to small cohorts

## What this skill does

Help the intended reader complete a real task involving progressive deployment to small cohorts.

## How to think

Use the implementation as the source of truth. Explain rollback triggers before widespread user impact in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for progressive deployment to small cohorts against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering bad canary and healthy baseline. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint rollback triggers before widespread user impact.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
