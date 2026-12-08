---
name: gg-fault-injection-plan
description: Use when the user requests a design or implementation plan for controlled dependency failure tests.
---

# Plan controlled dependency failure tests

Inspect the existing entry points, contracts, and tests for controlled dependency failure tests. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: failure injection cannot affect unrelated test runs. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include timeout and partial response. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
