---
name: gg-blob-lifecycle-plan
description: Use when the user requests a design or implementation plan for object storage references and cleanup.
---

# Plan object storage references and cleanup

## What this skill does

Produce a repository-grounded plan for object storage references and cleanup, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: cleanup never deletes a blob still referenced by a record. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for object storage references and cleanup. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for concurrent detach and retry, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove cleanup never deletes a blob still referenced by a record.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
