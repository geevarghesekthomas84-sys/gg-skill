---
name: gg-time-series-rollups-plan
description: Use when the user requests a design or implementation plan for aggregated time-series data.
---

# Plan aggregated time-series data

Inspect the existing entry points, contracts, and tests for aggregated time-series data. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: rollups preserve boundary and timezone semantics. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include late event and daylight-saving change. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
