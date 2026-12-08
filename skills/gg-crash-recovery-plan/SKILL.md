---
name: gg-crash-recovery-plan
description: Use when the user requests a design or implementation plan for recovery after application crashes.
---

# Plan recovery after application crashes

Inspect the existing entry points, contracts, and tests for recovery after application crashes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: incomplete writes do not become accepted records. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include kill during save. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
