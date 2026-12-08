---
name: gg-batch-endpoints-plan
description: Use when the user requests a design or implementation plan for multi-item API operations.
---

# Plan multi-item API operations

Inspect the existing entry points, contracts, and tests for multi-item API operations. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: partial results identify exactly which items changed. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include mixed valid and invalid items. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
