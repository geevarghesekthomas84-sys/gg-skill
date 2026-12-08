---
name: gg-secret-handling-plan
description: Use when the user requests a design or implementation plan for credential loading and logging.
---

# Plan credential loading and logging

Inspect the existing entry points, contracts, and tests for credential loading and logging. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: secrets never appear in source logs or error responses. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include startup failure and debug output. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
