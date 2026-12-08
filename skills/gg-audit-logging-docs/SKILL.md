---
name: gg-audit-logging-docs
description: Use when writing or updating documentation for security event records.
---

# Document security event records

## What this skill does

Help the intended reader complete a real task involving security event records.

## How to think

Use the implementation as the source of truth. Explain events identify action and actor without storing secrets in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for security event records against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering failed login and permission denial. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint events identify action and actor without storing secrets.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
