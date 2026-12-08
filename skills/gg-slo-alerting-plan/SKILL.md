---
name: gg-slo-alerting-plan
description: Use when the user requests a design or implementation plan for user-facing service level alerts.
---

# Plan user-facing service level alerts

Inspect the existing entry points, contracts, and tests for user-facing service level alerts. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: alerts trigger on sustained user impact rather than noise. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include burn-rate window and recovery. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
