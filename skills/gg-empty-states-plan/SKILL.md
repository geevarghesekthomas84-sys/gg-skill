---
name: gg-empty-states-plan
description: Use when the user requests a design or implementation plan for useful empty search and collection screens.
---

# Plan useful empty search and collection screens

Inspect the existing entry points, contracts, and tests for useful empty search and collection screens. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: an empty result never masquerades as a loading failure. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include zero results and cleared filters. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
