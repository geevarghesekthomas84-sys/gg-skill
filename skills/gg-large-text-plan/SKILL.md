---
name: gg-large-text-plan
description: Use when the user requests a design or implementation plan for font scaling and dynamic type.
---

# Plan font scaling and dynamic type

Inspect the existing entry points, contracts, and tests for font scaling and dynamic type. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: essential actions remain reachable at maximum text size. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include large type and landscape. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
