---
name: gg-multi-tenancy-plan
description: Use when the user requests a design or implementation plan for tenant isolation in data and caches.
---

# Plan tenant isolation in data and caches

Inspect the existing entry points, contracts, and tests for tenant isolation in data and caches. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: tenant identity scopes every read write and cache key. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cross-tenant request matrix. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
