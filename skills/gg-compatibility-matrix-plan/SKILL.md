---
name: gg-compatibility-matrix-plan
description: Use when the user requests a design or implementation plan for tests across supported runtimes and clients.
---

# Plan tests across supported runtimes and clients

Inspect the existing entry points, contracts, and tests for tests across supported runtimes and clients. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: declared support has a passing representative check. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include old client and latest runtime. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
