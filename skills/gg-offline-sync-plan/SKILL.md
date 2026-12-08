---
name: gg-offline-sync-plan
description: Use when the user requests a design or implementation plan for offline edits and reconciliation.
---

# Plan offline edits and reconciliation

Inspect the existing entry points, contracts, and tests for offline edits and reconciliation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: conflicts preserve user intent and are visible. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include concurrent offline edits. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
