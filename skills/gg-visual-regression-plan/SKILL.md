---
name: gg-visual-regression-plan
description: Use when the user requests a design or implementation plan for visual changes across viewports.
---

# Plan visual changes across viewports

Inspect the existing entry points, contracts, and tests for visual changes across viewports. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: intentional appearance changes are reviewed before baseline updates. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include mobile desktop and dark mode. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
