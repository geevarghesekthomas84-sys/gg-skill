---
name: gg-responsive-layout-plan
description: Use when the user requests a design or implementation plan for layouts across narrow and wide viewports.
---

# Plan layouts across narrow and wide viewports

Inspect the existing entry points, contracts, and tests for layouts across narrow and wide viewports. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: content remains usable without horizontal overflow. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include phone tablet and desktop widths. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
