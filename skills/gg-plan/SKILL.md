---
name: gg-plan
description: Turn a requested code change into an implementation plan grounded in the current repository. Use when the user wants planning, scope, architecture choices, or a breakdown before implementation.
---

# Plan a change

## What this skill does

Turn a requested change into a plan someone can implement and verify in this repository.

## How to think

Separate confirmed code behavior from assumptions. Choose the smallest boundary that
can own the change, using existing contracts and conventions when they fit. Clarify
only choices that materially change the outcome.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests. Trace
   one existing path comparable to the requested behavior.
2. State the intended behavior. Map affected data, persistence, business logic,
   callers, and user-facing entry points.
3. Compare feasible boundaries and choose one. Include migration and compatibility
   work only where current code requires it.
4. Order implementation steps and add observable acceptance checks. Tie each
   concrete risk to a mitigation or experiment.

## Done when

The reader knows where to start, what to change, and how to prove the behavior.
For a large change, make the first milestone a usable vertical slice. A
planning-only request ends with the plan; continue implementing when requested.
