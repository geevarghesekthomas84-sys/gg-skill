---
name: gg-supply-chain-provenance-plan
description: Use when the user requests a design or implementation plan for artifact origin and build attestations.
---

# Plan artifact origin and build attestations

Inspect the existing entry points, contracts, and tests for artifact origin and build attestations. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: published artifact traces to the reviewed source commit. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include mismatched digest and unsigned artifact. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
