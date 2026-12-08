---
name: gg-soft-deletion-plan
description: Use when the user requests a design or implementation plan for logical deletion and restoration.
---

# Plan logical deletion and restoration

Inspect the existing entry points, contracts, and tests for logical deletion and restoration. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: deleted records stay excluded from ordinary reads. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include restore and unique-key reuse. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
