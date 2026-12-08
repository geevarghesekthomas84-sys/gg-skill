---
name: gg-configuration-drift-plan
description: Use when the user requests a design or implementation plan for configuration consistency across environments.
---

# Plan configuration consistency across environments

Inspect the existing entry points, contracts, and tests for configuration consistency across environments. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: secrets and environment-specific values stay out of shared files. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include diff staging and production. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
