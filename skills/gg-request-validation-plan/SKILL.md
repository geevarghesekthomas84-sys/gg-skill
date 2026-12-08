---
name: gg-request-validation-plan
description: Use when the user requests a design or implementation plan for HTTP request parsing and schema validation.
---

# Plan HTTP request parsing and schema validation

## What this skill does

Produce a repository-grounded plan for HTTP request parsing and schema validation, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: malformed input fails before domain mutation. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for HTTP request parsing and schema validation. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for missing wrong-type and extra fields, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove malformed input fails before domain mutation.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
