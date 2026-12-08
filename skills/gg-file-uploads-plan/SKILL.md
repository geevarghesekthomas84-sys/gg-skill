---
name: gg-file-uploads-plan
description: Use when the user requests a design or implementation plan for streamed upload validation.
---

# Plan streamed upload validation

Inspect the existing entry points, contracts, and tests for streamed upload validation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: untrusted filenames never determine filesystem paths. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include oversized file and path-like name. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
