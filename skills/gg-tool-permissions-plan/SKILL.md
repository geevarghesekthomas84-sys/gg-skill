---
name: gg-tool-permissions-plan
description: Use when the user requests a design or implementation plan for approval boundaries for agent actions.
---

# Plan approval boundaries for agent actions

Inspect the existing entry points, contracts, and tests for approval boundaries for agent actions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: tool calls execute only within granted scope. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include read-only task and denied write. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
