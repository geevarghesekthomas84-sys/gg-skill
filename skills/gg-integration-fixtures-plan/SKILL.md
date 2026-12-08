---
name: gg-integration-fixtures-plan
description: Use when the user requests a design or implementation plan for isolated database and service fixtures.
---

# Plan isolated database and service fixtures

Inspect the existing entry points, contracts, and tests for isolated database and service fixtures. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: each test starts without state from another test. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include reordered test execution. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
