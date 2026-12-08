---
name: gg-deployment-health-plan
description: Use when the user requests a design or implementation plan for post-deploy health verification.
---

# Plan post-deploy health verification

Inspect the existing entry points, contracts, and tests for post-deploy health verification. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: health checks reflect user-facing dependencies. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include dependency outage and recovery. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
