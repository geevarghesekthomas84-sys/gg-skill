---
name: gg-app-updates-docs
description: Use when writing or updating documentation for migration across installed app versions.
---

# Document migration across installed app versions

## What this skill does

Help the intended reader complete a real task involving migration across installed app versions.

## How to think

Use the implementation as the source of truth. Explain older on-device data opens after upgrade in reader-facing terms rather than repeating internal code comments. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for migration across installed app versions against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering version skip and rollback. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint older on-device data opens after upgrade.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
