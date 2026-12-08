---
name: gg-evaluation-datasets-plan
description: Use when the user requests a design or implementation plan for versioned datasets for agent evaluation.
---

# Plan versioned datasets for agent evaluation

Inspect the existing entry points, contracts, and tests for versioned datasets for agent evaluation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: evaluation examples remain reproducible and uncontaminated. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include seed replay and held-out case. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
