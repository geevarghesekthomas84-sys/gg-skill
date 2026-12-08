---
name: gg-service-boundaries-plan
description: Use when the user requests a design or implementation plan for service decomposition decisions.
---

# Plan service decomposition decisions

Inspect the existing entry points, contracts, and tests for service decomposition decisions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a split has a clear owner for transactions and failures. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cross-service failure scenario. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
