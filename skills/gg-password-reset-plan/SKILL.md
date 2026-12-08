---
name: gg-password-reset-plan
description: Use when the user requests a design or implementation plan for account recovery token flow.
---

# Plan account recovery token flow

Inspect the existing entry points, contracts, and tests for account recovery token flow. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: reset tokens are single-use and expire. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include consumed token and account enumeration. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
