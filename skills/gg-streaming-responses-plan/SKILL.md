---
name: gg-streaming-responses-plan
description: Use when the user requests a design or implementation plan for incremental API response delivery.
---

# Plan incremental API response delivery

Inspect the existing entry points, contracts, and tests for incremental API response delivery. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: client cancellation releases server resources. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include large response and early disconnect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
