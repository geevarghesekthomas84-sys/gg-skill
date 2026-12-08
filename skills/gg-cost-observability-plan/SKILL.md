---
name: gg-cost-observability-plan
description: Use when the user requests a design or implementation plan for attribution of cloud spend to workloads.
---

# Plan attribution of cloud spend to workloads

Inspect the existing entry points, contracts, and tests for attribution of cloud spend to workloads. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: cost reports identify owner and anomalous growth. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include idle resource and traffic spike. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
