---
name: gg-theme-switching-plan
description: Use when the user requests a design or implementation plan for light dark and high-contrast themes.
---

# Plan light dark and high-contrast themes

Inspect the existing entry points, contracts, and tests for light dark and high-contrast themes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: stored theme choice does not cause unreadable content. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include first paint and system preference change. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
