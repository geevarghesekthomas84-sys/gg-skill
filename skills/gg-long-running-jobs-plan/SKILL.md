---
name: gg-long-running-jobs-plan
description: Use when the user requests a design or implementation plan for asynchronous job status APIs.
---

# Plan asynchronous job status APIs

Inspect the existing entry points, contracts, and tests for asynchronous job status APIs. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: clients can distinguish queued running failed and complete. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include polling and retry after failure. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
