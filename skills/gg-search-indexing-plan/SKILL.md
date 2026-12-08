---
name: gg-search-indexing-plan
description: Use when the user requests a design or implementation plan for index synchronization from primary records.
---

# Plan index synchronization from primary records

Inspect the existing entry points, contracts, and tests for index synchronization from primary records. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: deletes and updates eventually converge in search. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include update delete and replay. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
