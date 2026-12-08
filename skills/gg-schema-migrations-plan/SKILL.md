---
name: gg-schema-migrations-plan
description: Use when the user requests a design or implementation plan for backward-compatible database migrations.
---

# Plan backward-compatible database migrations

Inspect the existing entry points, contracts, and tests for backward-compatible database migrations. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: old and new application versions coexist during rollout. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include mixed-version read and write. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
