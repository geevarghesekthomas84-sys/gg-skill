---
name: gg-certificate-renewal-plan
description: Use when the user requests a design or implementation plan for TLS certificate expiry and replacement.
---

# Plan TLS certificate expiry and replacement

Inspect the existing entry points, contracts, and tests for TLS certificate expiry and replacement. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: certificate rotation completes before expiry. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include renewal failure and chain validation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
