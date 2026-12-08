---
name: gg-push-notifications-plan
description: Use when the user requests a design or implementation plan for push delivery and navigation.
---

# Plan push delivery and navigation

Inspect the existing entry points, contracts, and tests for push delivery and navigation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: duplicate pushes do not create duplicate actions. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include permission denied and repeated payload. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
