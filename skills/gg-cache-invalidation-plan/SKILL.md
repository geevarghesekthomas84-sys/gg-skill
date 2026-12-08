---
name: gg-cache-invalidation-plan
description: Use when the user requests a design or implementation plan for derived data cache freshness.
---

# Plan derived data cache freshness

Inspect the existing entry points, contracts, and tests for derived data cache freshness. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: mutations invalidate every affected cache key. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include write then read through cache. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
