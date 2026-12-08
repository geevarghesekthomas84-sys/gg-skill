---
name: gg-service-identity-docs
description: Use when writing or updating documentation for machine-to-machine authentication.
---

# Document machine-to-machine authentication

## What this skill does

Help the intended reader complete a real task involving machine-to-machine authentication.

## How to think

Use the implementation as the source of truth. Explain service credentials are scoped to the intended audience in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for machine-to-machine authentication against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering wrong audience and expired token. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint service credentials are scoped to the intended audience.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
