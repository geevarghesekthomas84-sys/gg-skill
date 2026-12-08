---
name: gg-state-machines-plan
description: Use when the user requests a design or implementation plan for explicit state transitions.
---

# Plan explicit state transitions

## What this skill does

Produce a repository-grounded plan for explicit state transitions, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: invalid transitions cannot mutate persisted state. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for explicit state transitions. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for transition matrix, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove invalid transitions cannot mutate persisted state.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
