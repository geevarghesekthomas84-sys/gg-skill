---
name: gg-worker-concurrency-plan
description: Use when the user requests a design or implementation plan for background worker throughput tuning.
---

# Plan background worker throughput tuning

Inspect the existing entry points, contracts, and tests for background worker throughput tuning. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: parallelism does not exceed downstream capacity. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include burst queue and slow dependency. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
