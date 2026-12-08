---
name: gg-infrastructure-drift-plan
description: Use when the user requests a design or implementation plan for deployed infrastructure versus declared state.
---

# Plan deployed infrastructure versus declared state

Inspect the existing entry points, contracts, and tests for deployed infrastructure versus declared state. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: unreviewed drift is detected before apply. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include manual change and plan output. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
