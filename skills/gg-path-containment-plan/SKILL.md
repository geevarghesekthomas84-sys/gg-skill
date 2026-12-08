---
name: gg-path-containment-plan
description: Use when the user requests a design or implementation plan for filesystem operations from user paths.
---

# Plan filesystem operations from user paths

Inspect the existing entry points, contracts, and tests for filesystem operations from user paths. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: resolved paths remain under the authorized root. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include traversal symlink and normal path. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
