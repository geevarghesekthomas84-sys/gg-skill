---
name: gg-hallucination-checks-docs
description: Use when writing or updating documentation for verification of generated factual claims.
---

# Document verification of generated factual claims

## What this skill does

Help the intended reader complete a real task involving verification of generated factual claims.

## How to think

Use the implementation as the source of truth. Explain unsupported claims are flagged before publication in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for verification of generated factual claims against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering missing citation and contradicted source. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint unsupported claims are flagged before publication.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
