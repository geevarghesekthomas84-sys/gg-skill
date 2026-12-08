---
name: gg-data-locality-plan
description: Use when the user requests a design or implementation plan for placement of data and computation.
---

# Plan placement of data and computation

Inspect the existing entry points, contracts, and tests for placement of data and computation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: cross-region calls are explicit in latency and residency decisions. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include region outage and residency rule. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
