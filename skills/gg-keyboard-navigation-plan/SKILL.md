---
name: gg-keyboard-navigation-plan
description: Use when the user requests a design or implementation plan for keyboard navigation across interactive controls.
---

# Plan keyboard navigation across interactive controls

Inspect the existing entry points, contracts, and tests for keyboard navigation across interactive controls. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: focus order follows the visible task flow. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include Tab and Shift+Tab paths. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
