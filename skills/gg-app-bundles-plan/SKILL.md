---
name: gg-app-bundles-plan
description: Use when the user requests a design or implementation plan for mobile package size and delivery.
---

# Plan mobile package size and delivery

Inspect the existing entry points, contracts, and tests for mobile package size and delivery. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: optional assets do not block first-use flow. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include fresh install and on-demand asset failure. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
