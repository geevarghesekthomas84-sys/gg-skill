---
name: gg-retrieval-grounding-plan
description: Use when the user requests a design or implementation plan for answers based on retrieved evidence.
---

# Plan answers based on retrieved evidence

Inspect the existing entry points, contracts, and tests for answers based on retrieved evidence. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: claims distinguish retrieved facts from model inference. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include missing source and conflicting documents. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
