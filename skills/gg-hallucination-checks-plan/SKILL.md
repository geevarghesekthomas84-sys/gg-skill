---
name: gg-hallucination-checks-plan
description: Use when the user requests a design or implementation plan for verification of generated factual claims.
---

# Plan verification of generated factual claims

Inspect the existing entry points, contracts, and tests for verification of generated factual claims. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: unsupported claims are flagged before publication. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing citation and contradicted source. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
