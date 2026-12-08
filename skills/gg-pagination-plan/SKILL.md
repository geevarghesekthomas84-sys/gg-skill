---
name: gg-pagination-plan
description: Use when the user requests a design or implementation plan for cursor pagination of changing collections.
---

# Plan cursor pagination of changing collections

Inspect the existing entry points, contracts, and tests for cursor pagination of changing collections. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: items are not silently skipped or repeated across pages. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include insert between page requests. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
