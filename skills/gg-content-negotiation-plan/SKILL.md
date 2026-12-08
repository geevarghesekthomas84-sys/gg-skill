---
name: gg-content-negotiation-plan
description: Use when the user requests a design or implementation plan for request and response media types.
---

# Plan request and response media types

Inspect the existing entry points, contracts, and tests for request and response media types. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: unsupported representations fail with a stable contract. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing Accept and wrong Content-Type. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
