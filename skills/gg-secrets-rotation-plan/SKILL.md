---
name: gg-secrets-rotation-plan
description: Use when the user requests a design or implementation plan for production credential rollover.
---

# Plan production credential rollover

Inspect the existing entry points, contracts, and tests for production credential rollover. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: rotation does not require downtime or expose old secrets. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include dual-key window and rollback. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
