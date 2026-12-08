---
name: gg-materialized-views-plan
description: Use when the user requests a design or implementation plan for derived database views and refresh.
---

# Plan derived database views and refresh

Inspect the existing entry points, contracts, and tests for derived database views and refresh. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: refresh produces a coherent snapshot for readers. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include concurrent source writes. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
