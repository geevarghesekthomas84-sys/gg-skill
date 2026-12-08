---
name: gg-cryptographic-key-rotation-plan
description: Use when the user requests a design or implementation plan for operational rotation of signing and encryption keys.
---

# Plan operational rotation of signing and encryption keys

Inspect the existing entry points, contracts, and tests for operational rotation of signing and encryption keys. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: old data remains verifiable during the intended overlap. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include new key and retired key. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
