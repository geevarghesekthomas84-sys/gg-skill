---
name: gg-client-retries-plan
description: Use when the user requests a design or implementation plan for outbound API retries and backoff.
---

# Plan outbound API retries and backoff

Inspect the existing entry points, contracts, and tests for outbound API retries and backoff. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: retries occur only for operations safe to repeat. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include rate limit and non-idempotent write. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
