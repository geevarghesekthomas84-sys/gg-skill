---
name: gg-app-lifecycle-plan
description: Use when the user requests a design or implementation plan for pause resume and process restoration.
---

# Plan pause resume and process restoration

Inspect the existing entry points, contracts, and tests for pause resume and process restoration. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: unsaved user state survives lifecycle interruption. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include background and process restart. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
