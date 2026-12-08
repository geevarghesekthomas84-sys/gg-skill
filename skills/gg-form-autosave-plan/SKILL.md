---
name: gg-form-autosave-plan
description: Use when the user requests a design or implementation plan for draft form persistence across navigation.
---

# Plan draft form persistence across navigation

Inspect the existing entry points, contracts, and tests for draft form persistence across navigation. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: an older save cannot overwrite a newer draft. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include rapid edits and offline retry. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
