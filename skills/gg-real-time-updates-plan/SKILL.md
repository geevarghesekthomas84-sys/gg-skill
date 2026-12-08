---
name: gg-real-time-updates-plan
description: Use when the user requests a design or implementation plan for live UI updates from server events.
---

# Plan live UI updates from server events

Inspect the existing entry points, contracts, and tests for live UI updates from server events. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: duplicate or stale events cannot regress visible state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include reconnect and out-of-order events. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
