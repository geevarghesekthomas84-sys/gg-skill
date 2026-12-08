---
name: gg-request-validation-plan
description: Use when the user requests a design or implementation plan for HTTP request parsing and schema validation.
---

# Plan HTTP request parsing and schema validation

Inspect the existing entry points, contracts, and tests for HTTP request parsing and schema validation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: malformed input fails before domain mutation. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing wrong-type and extra fields. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
