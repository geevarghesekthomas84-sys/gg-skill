---
name: gg-offline-storage-plan
description: Use when the user requests a design or implementation plan for local mobile persistence.
---

# Plan local mobile persistence

Inspect the existing entry points, contracts, and tests for local mobile persistence. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: queued edits survive restart and sync once. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include airplane mode and reconnect. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
