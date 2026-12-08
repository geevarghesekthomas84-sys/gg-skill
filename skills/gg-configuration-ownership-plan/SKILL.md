---
name: gg-configuration-ownership-plan
description: Use when the user requests a design or implementation plan for configuration defaults and precedence.
---

# Plan configuration defaults and precedence

Inspect the existing entry points, contracts, and tests for configuration defaults and precedence. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: deployment overrides are visible and validated. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing value and conflicting source. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
