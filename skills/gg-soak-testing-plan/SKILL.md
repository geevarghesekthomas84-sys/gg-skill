---
name: gg-soak-testing-plan
description: Use when the user requests a design or implementation plan for long-duration resource stability tests.
---

# Plan long-duration resource stability tests

Inspect the existing entry points, contracts, and tests for long-duration resource stability tests. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: resource usage returns to baseline after traffic stops. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include memory growth and connection leak. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
