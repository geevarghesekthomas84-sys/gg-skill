---
name: gg-data-quality-checks-plan
description: Use when the user requests a design or implementation plan for checks on incoming datasets.
---

# Plan checks on incoming datasets

Inspect the existing entry points, contracts, and tests for checks on incoming datasets. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: rejected data is traceable to its source row. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include null key and distribution shift. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
