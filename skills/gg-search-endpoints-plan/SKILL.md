---
name: gg-search-endpoints-plan
description: Use when the user requests a design or implementation plan for filtered search APIs.
---

# Plan filtered search APIs

Inspect the existing entry points, contracts, and tests for filtered search APIs. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: filters and sort order are deterministic across pages. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include combined filters and equal sort keys. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
