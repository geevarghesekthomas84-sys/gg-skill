---
name: gg-security-regression-tests-plan
description: Use when the user requests a design or implementation plan for tests for fixed authorization defects.
---

# Plan tests for fixed authorization defects

Inspect the existing entry points, contracts, and tests for tests for fixed authorization defects. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a test proves the previous exploit no longer works. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cross-identity request and permitted request. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
