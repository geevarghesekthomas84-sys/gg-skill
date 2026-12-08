---
name: gg-conversation-memory-docs
description: Use when writing or updating documentation for retention of long-running agent context.
---

# Document retention of long-running agent context

## What this skill does

Help the intended reader complete a real task involving retention of long-running agent context.

## How to think

Use the implementation as the source of truth. Explain stored memory can be corrected or removed in reader-facing terms rather than repeating internal code comments. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for retention of long-running agent context against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering stale preference and deletion request. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint stored memory can be corrected or removed.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
