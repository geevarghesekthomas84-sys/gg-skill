---
name: gg-widget-updates-plan
description: Use when the user requests a design or implementation plan for home-screen widget refresh and actions.
---

# Plan home-screen widget refresh and actions

Inspect the existing entry points, contracts, and tests for home-screen widget refresh and actions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: stale widget data cannot trigger an invalid action. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include app logout and delayed refresh. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
