---
name: gg-event-contracts-plan
description: Use when the user requests a design or implementation plan for domain event schemas and consumers.
---

# Plan domain event schemas and consumers

Inspect the existing entry points, contracts, and tests for domain event schemas and consumers. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: old consumers tolerate additive event changes. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include replay old and new payloads. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
