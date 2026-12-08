---
name: gg-loading-states-plan
description: Use when the user requests a design or implementation plan for loading progress and pending actions.
---

# Plan loading progress and pending actions

Inspect the existing entry points, contracts, and tests for loading progress and pending actions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: repeated input cannot submit the same action twice. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include slow and failed responses. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
