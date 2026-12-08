---
name: gg-saga-compensation-plan
description: Use when the user requests a design or implementation plan for multi-step distributed transactions.
---

# Plan multi-step distributed transactions

Inspect the existing entry points, contracts, and tests for multi-step distributed transactions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: partial completion has a defined recovery path. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include failure after external side effect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
