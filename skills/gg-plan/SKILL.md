---
name: gg-plan
description: Turn a requested code change into an implementation plan grounded in the current repository. Use when the user wants planning, scope, architecture choices, or a breakdown before implementation.
---

# Plan a change

Read the request, project instructions, entry points, and relevant tests. Trace one
existing path comparable to the requested behavior before proposing new structure.

Separate confirmed facts from assumptions. Clarify only choices that materially
change the outcome; choose routine implementation details using repository conventions.
Locate the narrowest useful boundaries: data contract, persistence, business logic,
and user-facing entry point. Mark migrations and compatibility constraints explicitly.

Produce a plan with the intended behavior, affected files or modules, ordered work,
and observable acceptance checks. Tie each risk to a concrete mitigation or experiment.
For a small change, a short paragraph is enough. For a large change, make the first
milestone a usable vertical slice and describe what later milestones depend on.

A planning-only request ends with the plan. If implementation was also requested,
continue within that scope unless a material unresolved choice prevents progress.
