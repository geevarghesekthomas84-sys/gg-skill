---
name: gg-focus-management-plan
description: Use when the user requests a design or implementation plan for focus after dialogs and route changes.
---

# Plan focus after dialogs and route changes

Inspect the existing entry points, contracts, and tests for focus after dialogs and route changes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: focus returns to the invoking control when a dialog closes. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include open close and Escape paths. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
