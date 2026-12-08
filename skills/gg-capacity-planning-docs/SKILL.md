---
name: gg-capacity-planning-docs
description: Use when writing or updating documentation for resource sizing for expected traffic.
---

# Document resource sizing for expected traffic

## What this skill does

Help the intended reader complete a real task involving resource sizing for expected traffic.

## How to think

Use the implementation as the source of truth. Explain capacity estimates include peak load and failure headroom in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for resource sizing for expected traffic against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering peak replay and single-node loss. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint capacity estimates include peak load and failure headroom.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
