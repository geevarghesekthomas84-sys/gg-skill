---
name: gg-backpressure-plan
description: Use when the user requests a design or implementation plan for control of work entering a busy system.
---

# Plan control of work entering a busy system

Inspect the existing entry points, contracts, and tests for control of work entering a busy system. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: overload is rejected or queued within a known bound. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include slow consumer and traffic burst. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
