---
name: gg-data-retention-plan
description: Use when the user requests a design or implementation plan for expiry and deletion of stored records.
---

# Plan expiry and deletion of stored records

Inspect the existing entry points, contracts, and tests for expiry and deletion of stored records. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: deletion respects legal holds and related references. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include boundary dates and held records. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
