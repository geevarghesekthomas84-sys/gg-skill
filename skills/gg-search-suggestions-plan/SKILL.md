---
name: gg-search-suggestions-plan
description: Use when the user requests a design or implementation plan for asynchronous search suggestions.
---

# Plan asynchronous search suggestions

Inspect the existing entry points, contracts, and tests for asynchronous search suggestions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: late responses cannot replace newer query results. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include out-of-order responses and empty query. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
