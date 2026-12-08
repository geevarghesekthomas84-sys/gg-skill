---
name: gg-form-validation-plan
description: Use when the user requests a design or implementation plan for client-side form validation and server error display.
---

# Plan client-side form validation and server error display

## What this skill does

Produce a repository-grounded plan for client-side form validation and server error display, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: never discard entered values after validation fails. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for client-side form validation and server error display. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for invalid and valid submissions, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove never discard entered values after validation fails.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
