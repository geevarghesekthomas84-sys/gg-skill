---
name: gg-error-boundaries-plan
description: Use when the user requests a design or implementation plan for component failures and recovery UI.
---

# Plan component failures and recovery UI

Inspect the existing entry points, contracts, and tests for component failures and recovery UI. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: an error in one region does not erase unrelated work. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include throwing child and retry. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
