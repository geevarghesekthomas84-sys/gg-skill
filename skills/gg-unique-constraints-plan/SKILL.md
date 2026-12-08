---
name: gg-unique-constraints-plan
description: Use when the user requests a design or implementation plan for database uniqueness for business keys.
---

# Plan database uniqueness for business keys

Inspect the existing entry points, contracts, and tests for database uniqueness for business keys. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: concurrent writers cannot create duplicate logical records. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include parallel create attempts. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
