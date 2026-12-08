---
name: gg-form-validation-plan
description: Use when the user requests a design or implementation plan for client-side form validation and server error display.
---

# Plan client-side form validation and server error display

Inspect the existing entry points, contracts, and tests for client-side form validation and server error display. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: never discard entered values after validation fails. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include invalid and valid submissions. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
