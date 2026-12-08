---
name: gg-screen-reader-plan
description: Use when the user requests a design or implementation plan for mobile accessibility semantics.
---

# Plan mobile accessibility semantics

Inspect the existing entry points, contracts, and tests for mobile accessibility semantics. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: controls expose name role and state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include platform screen reader traversal. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
