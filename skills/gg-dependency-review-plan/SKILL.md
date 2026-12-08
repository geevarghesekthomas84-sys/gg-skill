---
name: gg-dependency-review-plan
description: Use when the user requests a design or implementation plan for third-party dependency updates.
---

# Plan third-party dependency updates

Inspect the existing entry points, contracts, and tests for third-party dependency updates. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: upgrades preserve behavior and use verified advisories. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include lockfile diff and focused tests. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
