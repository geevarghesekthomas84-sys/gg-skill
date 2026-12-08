---
name: gg-error-contracts-plan
description: Use when the user requests a design or implementation plan for structured API errors.
---

# Plan structured API errors

Inspect the existing entry points, contracts, and tests for structured API errors. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: private stack traces never reach clients. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include validation and internal failures. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
