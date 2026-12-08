---
name: gg-security-headers-docs
description: Use when writing or updating documentation for HTTP response hardening headers.
---

# Document HTTP response hardening headers

## What this skill does

Help the intended reader complete a real task involving HTTP response hardening headers.

## How to think

Use the implementation as the source of truth. Explain sensitive responses cannot be cached by shared intermediaries in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for HTTP response hardening headers against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering redirect and authenticated page. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint sensitive responses cannot be cached by shared intermediaries.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
