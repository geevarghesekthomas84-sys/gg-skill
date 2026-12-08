---
name: gg-drag-and-drop-plan
description: Use when the user requests a design or implementation plan for pointer and keyboard reordering.
---

# Plan pointer and keyboard reordering

Inspect the existing entry points, contracts, and tests for pointer and keyboard reordering. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: reordering remains possible without a pointer. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include keyboard move and canceled drag. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
