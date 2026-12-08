---
name: gg-tool-calling-docs
description: Use when writing or updating documentation for agent tool selection and arguments.
---

# Document agent tool selection and arguments

## What this skill does

Help the intended reader complete a real task involving agent tool selection and arguments.

## How to think

Use the implementation as the source of truth. Explain tool arguments satisfy schema and authorization before execution in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for agent tool selection and arguments against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering invalid args and denied action. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint tool arguments satisfy schema and authorization before execution.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
