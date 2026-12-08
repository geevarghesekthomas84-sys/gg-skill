---
name: gg-biometric-unlock-plan
description: Use when the user requests a design or implementation plan for biometric access to local secrets.
---

# Plan biometric access to local secrets

Inspect the existing entry points, contracts, and tests for biometric access to local secrets. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: biometric failure never bypasses device authentication. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include changed enrollment and canceled prompt. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
