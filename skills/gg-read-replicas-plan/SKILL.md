---
name: gg-read-replicas-plan
description: Use when the user requests a design or implementation plan for replica-backed reads after writes.
---

# Plan replica-backed reads after writes

Inspect the existing entry points, contracts, and tests for replica-backed reads after writes. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: read-after-write flows do not silently show stale state. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include replica lag and failover. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
