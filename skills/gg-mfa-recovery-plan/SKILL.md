---
name: gg-mfa-recovery-plan
description: Use when the user requests a design or implementation plan for multi-factor recovery codes and fallback.
---

# Plan multi-factor recovery codes and fallback

Inspect the existing entry points, contracts, and tests for multi-factor recovery codes and fallback. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: one recovery code cannot be redeemed twice. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include concurrent redemption and lockout. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
