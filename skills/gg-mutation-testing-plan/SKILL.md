---
name: gg-mutation-testing-plan
description: Use when the user requests a design or implementation plan for verification that assertions catch regressions.
---

# Plan verification that assertions catch regressions

Inspect the existing entry points, contracts, and tests for verification that assertions catch regressions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: surviving mutations are inspected before claiming coverage. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include changed branch and surviving mutant. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
