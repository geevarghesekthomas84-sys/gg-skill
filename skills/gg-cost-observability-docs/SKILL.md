---
name: gg-cost-observability-docs
description: Use when writing or updating documentation for attribution of cloud spend to workloads.
---

# Document attribution of cloud spend to workloads

## What this skill does

Help the intended reader complete a real task involving attribution of cloud spend to workloads.

## How to think

Use the implementation as the source of truth. Explain cost reports identify owner and anomalous growth in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for attribution of cloud spend to workloads against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering idle resource and traffic spike. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint cost reports identify owner and anomalous growth.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
