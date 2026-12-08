---
name: gg-bounded-contexts-plan
description: Use when the user requests a design or implementation plan for domain ownership and terminology.
---

# Plan domain ownership and terminology

Inspect the existing entry points, contracts, and tests for domain ownership and terminology. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: one business rule has a clear owning module. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include cross-context workflow and duplicate rule. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
