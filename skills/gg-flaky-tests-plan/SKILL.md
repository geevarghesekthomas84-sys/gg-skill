---
name: gg-flaky-tests-plan
description: Use when the user requests a design or implementation plan for nondeterministic test diagnosis.
---

# Plan nondeterministic test diagnosis

Inspect the existing entry points, contracts, and tests for nondeterministic test diagnosis. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: retries do not hide the underlying race. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include seed time and scheduling isolation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
