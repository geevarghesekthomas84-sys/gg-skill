---
name: gg-partition-management-plan
description: Use when the user requests a design or implementation plan for table partition creation and pruning.
---

# Plan table partition creation and pruning

Inspect the existing entry points, contracts, and tests for table partition creation and pruning. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: boundary records land in a queryable partition. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include month rollover and missing partition. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
