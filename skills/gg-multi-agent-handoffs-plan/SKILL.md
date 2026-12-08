---
name: gg-multi-agent-handoffs-plan
description: Use when the user requests a design or implementation plan for transfer of work between specialized agents.
---

# Plan transfer of work between specialized agents

Inspect the existing entry points, contracts, and tests for transfer of work between specialized agents. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: handoffs preserve task constraints and evidence. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include partial result and conflicting conclusion. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
