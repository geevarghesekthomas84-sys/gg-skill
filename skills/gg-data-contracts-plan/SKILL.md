---
name: gg-data-contracts-plan
description: Use when the user requests a design or implementation plan for shared schemas between producers and consumers.
---

# Plan shared schemas between producers and consumers

Inspect the existing entry points, contracts, and tests for shared schemas between producers and consumers. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: breaking field changes are detected before deployment. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include old consumer and missing field. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
