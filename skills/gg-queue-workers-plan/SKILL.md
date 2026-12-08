---
name: gg-queue-workers-plan
description: Use when the user requests a design or implementation plan for background worker processing.
---

# Plan background worker processing

Inspect the existing entry points, contracts, and tests for background worker processing. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: crashes do not lose work or produce duplicate external effects. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include retry and worker interruption. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
