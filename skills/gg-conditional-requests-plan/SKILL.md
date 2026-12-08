---
name: gg-conditional-requests-plan
description: Use when the user requests a design or implementation plan for ETag and conditional HTTP operations.
---

# Plan ETag and conditional HTTP operations

Inspect the existing entry points, contracts, and tests for ETag and conditional HTTP operations. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: stale clients cannot overwrite a newer representation. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include If-Match conflict and unchanged read. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
