---
name: gg-audit-logging-plan
description: Use when the user requests a design or implementation plan for security event records.
---

# Plan security event records

Inspect the existing entry points, contracts, and tests for security event records. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: events identify action and actor without storing secrets. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include failed login and permission denial. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
