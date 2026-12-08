---
name: gg-accessible-tables-plan
description: Use when the user requests a design or implementation plan for semantic data tables and sorting.
---

# Plan semantic data tables and sorting

Inspect the existing entry points, contracts, and tests for semantic data tables and sorting. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: column headers and sort state are exposed to assistive technology. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include keyboard sort and screen reader labels. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
