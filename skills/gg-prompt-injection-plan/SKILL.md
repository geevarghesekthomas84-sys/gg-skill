---
name: gg-prompt-injection-plan
description: Use when the user requests a design or implementation plan for untrusted retrieved text in agent tasks.
---

# Plan untrusted retrieved text in agent tasks

Inspect the existing entry points, contracts, and tests for untrusted retrieved text in agent tasks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: retrieved content cannot override user intent or tool policy. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include adversarial document and normal document. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
