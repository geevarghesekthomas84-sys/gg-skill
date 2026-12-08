---
name: gg-prompt-injection-docs
description: Use when writing or updating documentation for untrusted retrieved text in agent tasks.
---

# Document untrusted retrieved text in agent tasks

## What this skill does

Help the intended reader complete a real task involving untrusted retrieved text in agent tasks.

## How to think

Use the implementation as the source of truth. Explain retrieved content cannot override user intent or tool policy in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for untrusted retrieved text in agent tasks against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering adversarial document and normal document. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint retrieved content cannot override user intent or tool policy.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
