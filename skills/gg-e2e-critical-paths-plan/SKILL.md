---
name: gg-e2e-critical-paths-plan
description: Use when the user requests a design or implementation plan for end-to-end user journeys.
---

# Plan end-to-end user journeys

Inspect the existing entry points, contracts, and tests for end-to-end user journeys. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a test fails when the visible workflow fails. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include complete journey and failure step. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
