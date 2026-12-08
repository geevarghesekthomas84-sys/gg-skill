---
name: gg-permissions-plan
description: Use when the user requests a design or implementation plan for camera location and notification permissions.
---

# Plan camera location and notification permissions

Inspect the existing entry points, contracts, and tests for camera location and notification permissions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: denial keeps the core task usable. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include denied limited and granted states. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
