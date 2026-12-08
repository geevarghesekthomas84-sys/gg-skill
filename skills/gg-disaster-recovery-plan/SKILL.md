---
name: gg-disaster-recovery-plan
description: Use when the user requests a design or implementation plan for recovery of service after regional failure.
---

# Plan recovery of service after regional failure

Inspect the existing entry points, contracts, and tests for recovery of service after regional failure. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: recovery steps meet measured RPO and RTO. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include restore drill and missing dependency. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
