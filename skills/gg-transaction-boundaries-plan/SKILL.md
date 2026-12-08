---
name: gg-transaction-boundaries-plan
description: Use when the user requests a design or implementation plan for atomic multi-record changes.
---

# Plan atomic multi-record changes

Inspect the existing entry points, contracts, and tests for atomic multi-record changes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: partial failure leaves no half-applied business operation. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include failure between writes. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
