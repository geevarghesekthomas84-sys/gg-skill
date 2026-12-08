---
name: gg-ssrf-defense-plan
description: Use when the user requests a design or implementation plan for server-side URL fetching.
---

# Plan server-side URL fetching

Inspect the existing entry points, contracts, and tests for server-side URL fetching. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: untrusted URLs cannot reach private addresses or metadata services. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include redirect and DNS changes. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
