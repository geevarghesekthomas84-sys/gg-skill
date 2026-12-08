---
name: gg-data-retention-plan
description: Use when the user requests a design or implementation plan for expiry and deletion of stored records.
---

# Plan expiry and deletion of stored records

## What this skill does

Produce a repository-grounded plan for expiry and deletion of stored records, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: deletion respects legal holds and related references. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for expiry and deletion of stored records. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for boundary dates and held records, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove deletion respects legal holds and related references.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
