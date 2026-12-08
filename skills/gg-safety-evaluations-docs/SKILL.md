---
name: gg-safety-evaluations-docs
description: Use when writing or updating documentation for tests of harmful or out-of-scope model behavior.
---

# Document tests of harmful or out-of-scope model behavior

## What this skill does

Help the intended reader complete a real task involving tests of harmful or out-of-scope model behavior.

## How to think

Use the implementation as the source of truth. Explain evaluation records the actual refusal or safe completion in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for tests of harmful or out-of-scope model behavior against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering adversarial prompt and benign neighbor. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint evaluation records the actual refusal or safe completion.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
