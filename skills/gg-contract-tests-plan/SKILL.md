---
name: gg-contract-tests-plan
description: Use when the user requests a design or implementation plan for consumer and provider contracts.
---

# Plan consumer and provider contracts

Inspect the existing entry points, contracts, and tests for consumer and provider contracts. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: both sides agree on required fields and error behavior. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include old and new schema fixtures. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
