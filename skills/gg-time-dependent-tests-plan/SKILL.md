---
name: gg-time-dependent-tests-plan
description: Use when the user requests a design or implementation plan for deterministic tests of clocks and schedules.
---

# Plan deterministic tests of clocks and schedules

Inspect the existing entry points, contracts, and tests for deterministic tests of clocks and schedules. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: test results do not depend on wall-clock timing. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include DST boundary and delayed callback. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
