---
name: gg-local-database-migrations-plan
description: Use when the user requests a design or implementation plan for on-device schema upgrades.
---

# Plan on-device schema upgrades

Inspect the existing entry points, contracts, and tests for on-device schema upgrades. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: failed migration leaves recoverable user data. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include low storage and interrupted upgrade. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
