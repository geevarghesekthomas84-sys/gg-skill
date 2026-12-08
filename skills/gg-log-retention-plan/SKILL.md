---
name: gg-log-retention-plan
description: Use when the user requests a design or implementation plan for operational log storage lifecycle.
---

# Plan operational log storage lifecycle

Inspect the existing entry points, contracts, and tests for operational log storage lifecycle. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: retention removes expired logs without deleting active evidence. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include expiry boundary and incident hold. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
