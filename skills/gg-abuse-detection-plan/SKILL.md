---
name: gg-abuse-detection-plan
description: Use when the user requests a design or implementation plan for identifying abusive account activity.
---

# Plan identifying abusive account activity

Inspect the existing entry points, contracts, and tests for identifying abusive account activity. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: legitimate bursts remain distinguishable from sustained abuse. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include burst and distributed attempts. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
