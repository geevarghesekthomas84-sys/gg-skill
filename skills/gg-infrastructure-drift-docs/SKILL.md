---
name: gg-infrastructure-drift-docs
description: Use when writing or updating documentation for deployed infrastructure versus declared state.
---

# Document deployed infrastructure versus declared state

## What this skill does

Help the intended reader complete a real task involving deployed infrastructure versus declared state.

## How to think

Use the implementation as the source of truth. Explain unreviewed drift is detected before apply in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for deployed infrastructure versus declared state against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering manual change and plan output. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint unreviewed drift is detected before apply.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
