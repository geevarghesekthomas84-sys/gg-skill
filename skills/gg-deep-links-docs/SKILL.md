---
name: gg-deep-links-docs
description: Use when writing or updating documentation for mobile deep-link routing.
---

# Document mobile deep-link routing

## What this skill does

Help the intended reader complete a real task involving mobile deep-link routing.

## How to think

Use the implementation as the source of truth. Explain invalid links fail safely without opening privileged screens in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for mobile deep-link routing against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering cold and warm launch. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint invalid links fail safely without opening privileged screens.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
