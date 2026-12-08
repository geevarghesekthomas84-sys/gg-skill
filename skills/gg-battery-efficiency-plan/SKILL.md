---
name: gg-battery-efficiency-plan
description: Use when the user requests a design or implementation plan for background work and battery use.
---

# Plan background work and battery use

Inspect the existing entry points, contracts, and tests for background work and battery use. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: background polling stops when no longer needed. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include foreground background transition. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
