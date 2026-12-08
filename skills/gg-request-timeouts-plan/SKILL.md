---
name: gg-request-timeouts-plan
description: Use when the user requests a design or implementation plan for server and upstream request deadlines.
---

# Plan server and upstream request deadlines

Inspect the existing entry points, contracts, and tests for server and upstream request deadlines. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: timed-out work does not keep mutating state unnoticed. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include upstream hang and client disconnect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
