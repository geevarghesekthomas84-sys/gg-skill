---
name: gg-ci-pipelines-plan
description: Use when the user requests a design or implementation plan for continuous integration gates.
---

# Plan continuous integration gates

Inspect the existing entry points, contracts, and tests for continuous integration gates. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: failed required checks block the merge path. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include failing test and passing rerun. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
