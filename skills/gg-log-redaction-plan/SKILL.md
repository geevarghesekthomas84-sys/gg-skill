---
name: gg-log-redaction-plan
description: Use when the user requests a design or implementation plan for removal of secrets from telemetry.
---

# Plan removal of secrets from telemetry

Inspect the existing entry points, contracts, and tests for removal of secrets from telemetry. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: structured logs never serialize configured secret fields. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include nested payload and exception. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
