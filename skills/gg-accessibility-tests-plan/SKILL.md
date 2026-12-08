---
name: gg-accessibility-tests-plan
description: Use when the user requests a design or implementation plan for automated and manual accessibility checks.
---

# Plan automated and manual accessibility checks

Inspect the existing entry points, contracts, and tests for automated and manual accessibility checks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: automation does not replace keyboard and screen reader review. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include focus and accessible name checks. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
