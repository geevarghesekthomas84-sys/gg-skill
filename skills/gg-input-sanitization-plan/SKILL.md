---
name: gg-input-sanitization-plan
description: Use when the user requests a design or implementation plan for untrusted rich text and HTML rendering.
---

# Plan untrusted rich text and HTML rendering

Inspect the existing entry points, contracts, and tests for untrusted rich text and HTML rendering. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: sanitized content cannot execute active markup. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include encoded payload and allowed formatting. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
