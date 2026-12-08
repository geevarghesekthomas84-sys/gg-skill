---
name: gg-release-automation-plan
description: Use when the user requests a design or implementation plan for versioned release preparation.
---

# Plan versioned release preparation

Inspect the existing entry points, contracts, and tests for versioned release preparation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: published artifact matches the reviewed commit and version. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include artifact checksum and tag. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
