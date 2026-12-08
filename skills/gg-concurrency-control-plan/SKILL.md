---
name: gg-concurrency-control-plan
description: Use when the user requests a design or implementation plan for concurrent updates to shared state.
---

# Plan concurrent updates to shared state

Inspect the existing entry points, contracts, and tests for concurrent updates to shared state. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: lost updates are detected or prevented. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include parallel update collision. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
