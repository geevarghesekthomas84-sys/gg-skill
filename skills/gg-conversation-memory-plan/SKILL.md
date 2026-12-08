---
name: gg-conversation-memory-plan
description: Use when the user requests a design or implementation plan for retention of long-running agent context.
---

# Plan retention of long-running agent context

Inspect the existing entry points, contracts, and tests for retention of long-running agent context. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: stored memory can be corrected or removed. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include stale preference and deletion request. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
