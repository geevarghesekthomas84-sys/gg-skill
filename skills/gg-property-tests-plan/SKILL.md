---
name: gg-property-tests-plan
description: Use when the user requests a design or implementation plan for generated invariant checks.
---

# Plan generated invariant checks

Inspect the existing entry points, contracts, and tests for generated invariant checks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: generators include boundary and shrinking cases. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include seed replay of a failure. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
