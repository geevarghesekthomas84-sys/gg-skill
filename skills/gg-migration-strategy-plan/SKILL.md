---
name: gg-migration-strategy-plan
description: Use when the user requests a design or implementation plan for incremental replacement of legacy code.
---

# Plan incremental replacement of legacy code

Inspect the existing entry points, contracts, and tests for incremental replacement of legacy code. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: old and new paths agree while traffic shifts. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include shadow comparison and rollback. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
