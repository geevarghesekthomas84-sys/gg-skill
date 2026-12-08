---
name: gg-service-identity-plan
description: Use when the user requests a design or implementation plan for machine-to-machine authentication.
---

# Plan machine-to-machine authentication

Inspect the existing entry points, contracts, and tests for machine-to-machine authentication. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: service credentials are scoped to the intended audience. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include wrong audience and expired token. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
