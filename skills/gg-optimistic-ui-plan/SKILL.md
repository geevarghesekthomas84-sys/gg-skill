---
name: gg-optimistic-ui-plan
description: Use when the user requests a design or implementation plan for immediate UI updates before server confirmation.
---

# Plan immediate UI updates before server confirmation

Inspect the existing entry points, contracts, and tests for immediate UI updates before server confirmation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a failed mutation restores the correct prior state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include concurrent edits and rejected response. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
