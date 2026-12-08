---
name: gg-network-handoffs-docs
description: Use when writing or updating documentation for connectivity changes between networks.
---

# Document connectivity changes between networks

## What this skill does

Help the intended reader complete a real task involving connectivity changes between networks.

## How to think

Use the implementation as the source of truth. Explain in-flight writes are resolved before retry in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for connectivity changes between networks against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering Wi-Fi to cellular transition. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint in-flight writes are resolved before retry.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
