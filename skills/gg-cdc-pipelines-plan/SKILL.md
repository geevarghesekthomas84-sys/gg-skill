---
name: gg-cdc-pipelines-plan
description: Use when the user requests a design or implementation plan for change-data-capture consumers.
---

# Plan change-data-capture consumers

Inspect the existing entry points, contracts, and tests for change-data-capture consumers. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: replayed events cannot corrupt materialized state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include duplicate and out-of-order change. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
