---
name: gg-concurrent-tests-plan
description: Use when the user requests a design or implementation plan for race and interleaving regression tests.
---

# Plan race and interleaving regression tests

Inspect the existing entry points, contracts, and tests for race and interleaving regression tests. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: the test fails for the harmful interleaving. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include parallel writes and lock contention. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
