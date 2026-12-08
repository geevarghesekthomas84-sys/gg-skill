---
name: gg-client-routing-plan
description: Use when the user requests a design or implementation plan for navigation and deep links.
---

# Plan navigation and deep links

Inspect the existing entry points, contracts, and tests for navigation and deep links. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: refreshing a deep link restores the intended page. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include direct URL and back navigation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
