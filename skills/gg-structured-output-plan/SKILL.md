---
name: gg-structured-output-plan
description: Use when the user requests a design or implementation plan for model responses constrained to a schema.
---

# Plan model responses constrained to a schema

Inspect the existing entry points, contracts, and tests for model responses constrained to a schema. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: invalid output cannot cross the application boundary. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include truncated JSON and extra fields. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
