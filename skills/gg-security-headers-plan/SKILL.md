---
name: gg-security-headers-plan
description: Use when the user requests a design or implementation plan for HTTP response hardening headers.
---

# Plan HTTP response hardening headers

Inspect the existing entry points, contracts, and tests for HTTP response hardening headers. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: sensitive responses cannot be cached by shared intermediaries. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include redirect and authenticated page. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
