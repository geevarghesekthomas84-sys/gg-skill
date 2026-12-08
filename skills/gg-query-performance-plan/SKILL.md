---
name: gg-query-performance-plan
description: Use when the user requests a design or implementation plan for query plans for high-volume reads.
---

# Plan query plans for high-volume reads

Inspect the existing entry points, contracts, and tests for query plans for high-volume reads. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: performance work preserves returned records and ordering. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include plan and result comparison. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
