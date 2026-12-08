---
name: gg-supply-chain-provenance-docs
description: Use when writing or updating documentation for artifact origin and build attestations.
---

# Document artifact origin and build attestations

## What this skill does

Help the intended reader complete a real task involving artifact origin and build attestations.

## How to think

Use the implementation as the source of truth. Explain published artifact traces to the reviewed source commit in reader-facing terms rather than repeating internal code comments. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for artifact origin and build attestations against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering mismatched digest and unsigned artifact. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint published artifact traces to the reviewed source commit.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
