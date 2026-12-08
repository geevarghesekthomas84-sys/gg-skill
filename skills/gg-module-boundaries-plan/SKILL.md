---
name: gg-module-boundaries-plan
description: Use when the user requests a design or implementation plan for dependency boundaries between modules.
---

# Plan dependency boundaries between modules

Inspect the existing entry points, contracts, and tests for dependency boundaries between modules. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: business logic does not depend on transport details. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include dependency graph and focused import test. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
