---
name: gg-canary-rollout-plan
description: Use when the user requests a design or implementation plan for progressive deployment to small cohorts.
---

# Plan progressive deployment to small cohorts

Inspect the existing entry points, contracts, and tests for progressive deployment to small cohorts. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: rollback triggers before widespread user impact. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include bad canary and healthy baseline. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
