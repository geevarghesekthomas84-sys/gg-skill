---
name: gg-webhooks-plan
description: Use when the user requests a design or implementation plan for incoming webhook processing.
---

# Plan incoming webhook processing

Inspect the existing entry points, contracts, and tests for incoming webhook processing. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: unverified or duplicate deliveries do not mutate state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include bad signature and duplicate delivery. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
