---
name: gg-capacity-planning-plan
description: Use when the user requests a design or implementation plan for resource sizing for expected traffic.
---

# Plan resource sizing for expected traffic

Inspect the existing entry points, contracts, and tests for resource sizing for expected traffic. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: capacity estimates include peak load and failure headroom. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include peak replay and single-node loss. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
