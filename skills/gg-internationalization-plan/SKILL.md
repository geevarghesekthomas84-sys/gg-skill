---
name: gg-internationalization-plan
description: Use when the user requests a design or implementation plan for translated interface strings and plural rules.
---

# Plan translated interface strings and plural rules

Inspect the existing entry points, contracts, and tests for translated interface strings and plural rules. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: missing translations never hide required actions. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include plural counts and fallback locale. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
