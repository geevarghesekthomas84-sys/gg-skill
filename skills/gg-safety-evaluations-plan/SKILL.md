---
name: gg-safety-evaluations-plan
description: Use when the user requests a design or implementation plan for tests of harmful or out-of-scope model behavior.
---

# Plan tests of harmful or out-of-scope model behavior

Inspect the existing entry points, contracts, and tests for tests of harmful or out-of-scope model behavior. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: evaluation records the actual refusal or safe completion. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include adversarial prompt and benign neighbor. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
