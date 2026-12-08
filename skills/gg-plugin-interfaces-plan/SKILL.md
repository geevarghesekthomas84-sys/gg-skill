---
name: gg-plugin-interfaces-plan
description: Use when the user requests a design or implementation plan for extensible module interfaces.
---

# Plan extensible module interfaces

Inspect the existing entry points, contracts, and tests for extensible module interfaces. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: untrusted plugins receive only declared capabilities. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include unsupported hook and denied capability. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
