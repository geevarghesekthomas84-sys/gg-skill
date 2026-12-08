---
name: gg-slo-alerting-docs
description: Use when writing or updating documentation for user-facing service level alerts.
---

# Document user-facing service level alerts

## What this skill does

Help the intended reader complete a real task involving user-facing service level alerts.

## How to think

Use the implementation as the source of truth. Explain alerts trigger on sustained user impact rather than noise in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for user-facing service level alerts against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering burn-rate window and recovery. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint alerts trigger on sustained user impact rather than noise.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
