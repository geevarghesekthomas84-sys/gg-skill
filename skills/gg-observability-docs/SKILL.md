---
name: gg-observability-docs
description: Use when writing or updating documentation for logs metrics and traces for a service.
---

# Document logs metrics and traces for a service

## What this skill does

Help the intended reader complete a real task involving logs metrics and traces for a service.

## How to think

Use the implementation as the source of truth. Explain a request can be followed without exposing private data in reader-facing terms rather than repeating internal code comments. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for logs metrics and traces for a service against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering trace across a failure. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint a request can be followed without exposing private data.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
