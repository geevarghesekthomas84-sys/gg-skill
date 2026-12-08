---
name: gg-cache-consistency-plan
description: Use when the user requests a design or implementation plan for consistency boundaries for cached reads.
---

# Plan consistency boundaries for cached reads

Inspect the existing entry points, contracts, and tests for consistency boundaries for cached reads. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: staleness window is explicit for each user flow. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include write-followed-by-read and expiry. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
