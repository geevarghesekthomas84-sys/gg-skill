---
name: gg-deep-links-plan
description: Use when the user requests a design or implementation plan for mobile deep-link routing.
---

# Plan mobile deep-link routing

Inspect the existing entry points, contracts, and tests for mobile deep-link routing. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: invalid links fail safely without opening privileged screens. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cold and warm launch. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
