---
name: gg-authentication-plan
description: Use when the user requests a design or implementation plan for session establishment and renewal.
---

# Plan session establishment and renewal

Inspect the existing entry points, contracts, and tests for session establishment and renewal. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: expired or revoked credentials cannot create a valid session. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include expiry logout and replay. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
