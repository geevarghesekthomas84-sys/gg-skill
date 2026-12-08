---
name: gg-encryption-at-rest-plan
description: Use when the user requests a design or implementation plan for application-level data encryption.
---

# Plan application-level data encryption

Inspect the existing entry points, contracts, and tests for application-level data encryption. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: key rotation preserves access to existing ciphertext. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include old key and corrupted ciphertext. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
