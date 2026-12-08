---
name: gg-feature-flags-plan
description: Use when the user requests a design or implementation plan for controlled feature rollout.
---

# Plan controlled feature rollout

Inspect the existing entry points, contracts, and tests for controlled feature rollout. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: turning a flag off restores the old path safely. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include on off and partial rollout. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
