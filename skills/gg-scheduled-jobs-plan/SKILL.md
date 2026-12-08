---
name: gg-scheduled-jobs-plan
description: Use when the user requests a design or implementation plan for time-based background tasks.
---

# Plan time-based background tasks

Inspect the existing entry points, contracts, and tests for time-based background tasks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: missed or repeated triggers do not corrupt state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include delayed and duplicate run. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
