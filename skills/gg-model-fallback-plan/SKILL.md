---
name: gg-model-fallback-plan
description: Use when the user requests a design or implementation plan for failover between model providers.
---

# Plan failover between model providers

Inspect the existing entry points, contracts, and tests for failover between model providers. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: fallback preserves the task contract and privacy scope. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include provider outage and incompatible output. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
