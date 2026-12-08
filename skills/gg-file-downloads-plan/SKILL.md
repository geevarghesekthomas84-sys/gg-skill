---
name: gg-file-downloads-plan
description: Use when the user requests a design or implementation plan for browser download actions and status.
---

# Plan browser download actions and status

Inspect the existing entry points, contracts, and tests for browser download actions and status. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: failed downloads are visible and retriable. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include expired link and interrupted transfer. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
