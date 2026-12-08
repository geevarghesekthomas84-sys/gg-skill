---
name: gg-dependency-injection-plan
description: Use when the user requests a design or implementation plan for replaceable external dependencies.
---

# Plan replaceable external dependencies

Inspect the existing entry points, contracts, and tests for replaceable external dependencies. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: production wiring and test wiring share one contract. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include startup and fake implementation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
