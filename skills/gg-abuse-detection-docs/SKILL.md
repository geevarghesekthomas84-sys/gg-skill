---
name: gg-abuse-detection-docs
description: Use when writing or updating documentation for identifying abusive account activity.
---

# Document identifying abusive account activity

## What this skill does

Help the intended reader complete a real task involving identifying abusive account activity.

## How to think

Use the implementation as the source of truth. Explain legitimate bursts remain distinguishable from sustained abuse in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for identifying abusive account activity against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering burst and distributed attempts. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint legitimate bursts remain distinguishable from sustained abuse.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
