---
name: gg-network-handoffs-plan
description: Use when the user requests a design or implementation plan for connectivity changes between networks.
---

# Plan connectivity changes between networks

Inspect the existing entry points, contracts, and tests for connectivity changes between networks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: in-flight writes are resolved before retry. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include Wi-Fi to cellular transition. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
