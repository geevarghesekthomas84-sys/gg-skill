---
name: gg-load-testing-plan
description: Use when the user requests a design or implementation plan for capacity tests under realistic traffic.
---

# Plan capacity tests under realistic traffic

Inspect the existing entry points, contracts, and tests for capacity tests under realistic traffic. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: load generators report errors as well as throughput. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include ramp-up and saturation. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
