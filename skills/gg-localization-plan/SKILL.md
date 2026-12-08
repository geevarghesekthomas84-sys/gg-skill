---
name: gg-localization-plan
description: Use when the user requests a design or implementation plan for locale-aware text and formatting.
---

# Plan locale-aware text and formatting

Inspect the existing entry points, contracts, and tests for locale-aware text and formatting. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: translated content does not truncate essential controls. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include long strings and right-to-left layout. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
