---
name: gg-secure-storage-plan
description: Use when the user requests a design or implementation plan for mobile credential persistence.
---

# Plan mobile credential persistence

Inspect the existing entry points, contracts, and tests for mobile credential persistence. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: credentials are not stored in ordinary preferences. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include logout reinstall and backup. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
