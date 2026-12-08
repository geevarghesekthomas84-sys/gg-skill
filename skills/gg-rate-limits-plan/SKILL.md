---
name: gg-rate-limits-plan
description: Use when the user requests a design or implementation plan for per-identity request limits.
---

# Plan per-identity request limits

Inspect the existing entry points, contracts, and tests for per-identity request limits. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: one client cannot consume another client's budget. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include burst reset and concurrent callers. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
