---
name: gg-snapshot-testing-plan
description: Use when the user requests a design or implementation plan for maintained expected-output snapshots.
---

# Plan maintained expected-output snapshots

Inspect the existing entry points, contracts, and tests for maintained expected-output snapshots. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: snapshot updates are reviewed for behavioral changes. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include unexpected field and intentional update. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
