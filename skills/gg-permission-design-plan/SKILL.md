---
name: gg-permission-design-plan
description: Use when the user requests a design or implementation plan for least-privilege service permissions.
---

# Plan least-privilege service permissions

Inspect the existing entry points, contracts, and tests for least-privilege service permissions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a role can perform required tasks but not adjacent privileged tasks. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include allow and deny matrix. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
