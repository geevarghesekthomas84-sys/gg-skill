---
name: gg-retrieval-grounding-docs
description: Use when writing or updating documentation for answers based on retrieved evidence.
---

# Document answers based on retrieved evidence

## What this skill does

Help the intended reader complete a real task involving answers based on retrieved evidence.

## How to think

Use the implementation as the source of truth. Explain claims distinguish retrieved facts from model inference in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for answers based on retrieved evidence against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering missing source and conflicting documents. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint claims distinguish retrieved facts from model inference.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
