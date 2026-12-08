---
name: gg-tool-calling-plan
description: Use when the user requests a design or implementation plan for agent tool selection and arguments.
---

# Plan agent tool selection and arguments

Inspect the existing entry points, contracts, and tests for agent tool selection and arguments. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: tool arguments satisfy schema and authorization before execution. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include invalid args and denied action. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
