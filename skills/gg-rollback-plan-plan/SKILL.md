---
name: gg-rollback-plan-plan
description: Use when the user requests a design or implementation plan for reversible deployment changes.
---

# Plan reversible deployment changes

Inspect the existing entry points, contracts, and tests for reversible deployment changes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: rollback remains possible after schema and code changes. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include rehearse previous release. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
