---
name: gg-export-pipelines-plan
description: Use when the user requests a design or implementation plan for large data exports.
---

# Plan large data exports

Inspect the existing entry points, contracts, and tests for large data exports. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: exported rows match the requested scope and stable ordering. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include multi-page export and cancellation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
