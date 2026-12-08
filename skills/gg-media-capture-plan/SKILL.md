---
name: gg-media-capture-plan
description: Use when the user requests a design or implementation plan for camera and microphone capture workflows.
---

# Plan camera and microphone capture workflows

Inspect the existing entry points, contracts, and tests for camera and microphone capture workflows. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: denied capture permissions leave a usable alternative. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include permission denial and interrupted capture. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
