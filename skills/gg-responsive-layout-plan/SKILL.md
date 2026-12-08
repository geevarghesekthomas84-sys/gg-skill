---
name: gg-responsive-layout-plan
description: Use when the user requests a design or implementation plan for layouts across narrow and wide viewports.
---

# Plan layouts across narrow and wide viewports

## What this skill does

Produce a repository-grounded plan for layouts across narrow and wide viewports, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: content remains usable without horizontal overflow. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for layouts across narrow and wide viewports. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for phone tablet and desktop widths, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove content remains usable without horizontal overflow.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
