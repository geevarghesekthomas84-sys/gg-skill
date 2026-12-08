---
name: gg-app-updates-plan
description: Use when the user requests a design or implementation plan for migration across installed app versions.
---

# Plan migration across installed app versions

Inspect the existing entry points, contracts, and tests for migration across installed app versions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: older on-device data opens after upgrade. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include version skip and rollback. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
