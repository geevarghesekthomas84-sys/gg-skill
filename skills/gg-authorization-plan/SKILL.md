---
name: gg-authorization-plan
description: Use when the user requests a design or implementation plan for object-level access decisions.
---

# Plan object-level access decisions

Inspect the existing entry points, contracts, and tests for object-level access decisions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: ownership is checked on every object operation. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cross-account read and write. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
