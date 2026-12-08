---
name: gg-virtualized-lists-plan
description: Use when the user requests a design or implementation plan for long list rendering and scroll restoration.
---

# Plan long list rendering and scroll restoration

Inspect the existing entry points, contracts, and tests for long list rendering and scroll restoration. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: virtualization keeps the focused item reachable. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include keyboard navigation and variable row heights. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
