---
name: gg-incident-response-plan
description: Use when the user requests a design or implementation plan for incident triage and mitigation.
---

# Plan incident triage and mitigation

Inspect the existing entry points, contracts, and tests for incident triage and mitigation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: mitigation is reversible and preserves evidence. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include rollback and recovery drill. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
