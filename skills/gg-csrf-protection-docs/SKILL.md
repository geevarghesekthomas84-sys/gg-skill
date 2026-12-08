---
name: gg-csrf-protection-docs
description: Use when writing or updating documentation for browser state-changing requests.
---

# Document browser state-changing requests

## What this skill does

Help the intended reader complete a real task involving browser state-changing requests.

## How to think

Use the implementation as the source of truth. Explain cross-site requests cannot reuse ambient credentials in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for browser state-changing requests against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering missing and valid token. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint cross-site requests cannot reuse ambient credentials.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
