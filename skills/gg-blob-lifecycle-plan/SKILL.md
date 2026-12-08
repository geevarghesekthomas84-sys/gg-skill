---
name: gg-blob-lifecycle-plan
description: Use when the user requests a design or implementation plan for object storage references and cleanup.
---

# Plan object storage references and cleanup

Inspect the existing entry points, contracts, and tests for object storage references and cleanup. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: cleanup never deletes a blob still referenced by a record. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include concurrent detach and retry. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
