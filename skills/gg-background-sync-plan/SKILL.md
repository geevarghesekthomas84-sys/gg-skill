---
name: gg-background-sync-plan
description: Use when the user requests a design or implementation plan for mobile synchronization under OS scheduling.
---

# Plan mobile synchronization under OS scheduling

Inspect the existing entry points, contracts, and tests for mobile synchronization under OS scheduling. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: interrupted sync resumes without duplicate mutation. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include app kill and reconnect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
