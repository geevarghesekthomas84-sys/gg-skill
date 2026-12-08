---
name: gg-content-security-policy-plan
description: Use when the user requests a design or implementation plan for browser script policy.
---

# Plan browser script policy

Inspect the existing entry points, contracts, and tests for browser script policy. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: untrusted markup cannot introduce executable script. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include inline script and allowed assets. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
