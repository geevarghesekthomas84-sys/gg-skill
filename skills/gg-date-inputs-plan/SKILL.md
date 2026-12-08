---
name: gg-date-inputs-plan
description: Use when the user requests a design or implementation plan for date and time entry across locales.
---

# Plan date and time entry across locales

Inspect the existing entry points, contracts, and tests for date and time entry across locales. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: stored instants and displayed local times remain distinguishable. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include DST boundary and invalid date. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
