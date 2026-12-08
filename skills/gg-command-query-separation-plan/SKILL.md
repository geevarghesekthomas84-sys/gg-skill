---
name: gg-command-query-separation-plan
description: Use when the user requests a design or implementation plan for separate read and write models.
---

# Plan separate read and write models

Inspect the existing entry points, contracts, and tests for separate read and write models. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: read projections cannot authorize a write alone. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include stale projection and denied command. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
