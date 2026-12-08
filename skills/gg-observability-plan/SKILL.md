---
name: gg-observability-plan
description: Use when the user requests a design or implementation plan for logs metrics and traces for a service.
---

# Plan logs metrics and traces for a service

Inspect the existing entry points, contracts, and tests for logs metrics and traces for a service. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a request can be followed without exposing private data. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include trace across a failure. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
