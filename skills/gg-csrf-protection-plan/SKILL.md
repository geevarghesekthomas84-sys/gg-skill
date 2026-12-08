---
name: gg-csrf-protection-plan
description: Use when the user requests a design or implementation plan for browser state-changing requests.
---

# Plan browser state-changing requests

Inspect the existing entry points, contracts, and tests for browser state-changing requests. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: cross-site requests cannot reuse ambient credentials. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing and valid token. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
