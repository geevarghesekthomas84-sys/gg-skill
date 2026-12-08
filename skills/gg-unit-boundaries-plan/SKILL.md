---
name: gg-unit-boundaries-plan
description: Use when the user requests a design or implementation plan for pure business logic tests.
---

# Plan pure business logic tests

Inspect the existing entry points, contracts, and tests for pure business logic tests. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: tests assert public results rather than internal call order. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include boundary and invalid inputs. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
