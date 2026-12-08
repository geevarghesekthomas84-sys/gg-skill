---
name: gg-platform-navigation-plan
description: Use when the user requests a design or implementation plan for back gestures and navigation stacks.
---

# Plan back gestures and navigation stacks

Inspect the existing entry points, contracts, and tests for back gestures and navigation stacks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: back navigation returns to the expected task state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include deep link and repeated back. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
