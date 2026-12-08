---
name: gg-api-key-rotation-plan
description: Use when the user requests a design or implementation plan for service API credential rotation.
---

# Plan service API credential rotation

Inspect the existing entry points, contracts, and tests for service API credential rotation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: old and new keys overlap only for the planned window. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include rotation and revoked key. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
