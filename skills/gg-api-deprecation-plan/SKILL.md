---
name: gg-api-deprecation-plan
description: Use when the user requests a design or implementation plan for public endpoint retirement.
---

# Plan public endpoint retirement

Inspect the existing entry points, contracts, and tests for public endpoint retirement. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: consumers have a verified migration path before removal. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include old client telemetry and sunset response. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
