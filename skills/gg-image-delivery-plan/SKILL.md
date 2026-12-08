---
name: gg-image-delivery-plan
description: Use when the user requests a design or implementation plan for responsive images and fallbacks.
---

# Plan responsive images and fallbacks

Inspect the existing entry points, contracts, and tests for responsive images and fallbacks. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: failed media does not hide essential meaning. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include slow image and missing asset. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
