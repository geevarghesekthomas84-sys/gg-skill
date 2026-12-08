---
name: gg-state-machines-plan
description: Use when the user requests a design or implementation plan for explicit state transitions.
---

# Plan explicit state transitions

Inspect the existing entry points, contracts, and tests for explicit state transitions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: invalid transitions cannot mutate persisted state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include transition matrix. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
