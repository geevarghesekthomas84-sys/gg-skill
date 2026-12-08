---
name: gg-structured-output-docs
description: Use when writing or updating documentation for model responses constrained to a schema.
---

# Document model responses constrained to a schema

## What this skill does

Help the intended reader complete a real task involving model responses constrained to a schema.

## How to think

Use the implementation as the source of truth. Explain invalid output cannot cross the application boundary in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for model responses constrained to a schema against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering truncated JSON and extra fields. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint invalid output cannot cross the application boundary.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
