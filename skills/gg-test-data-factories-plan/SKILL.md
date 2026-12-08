---
name: gg-test-data-factories-plan
description: Use when the user requests a design or implementation plan for maintainable realistic test data.
---

# Plan maintainable realistic test data

Inspect the existing entry points, contracts, and tests for maintainable realistic test data. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: factories keep valid defaults while exposing meaningful overrides. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include minimal record and edge override. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
