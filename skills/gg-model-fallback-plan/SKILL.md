---
name: gg-model-fallback-plan
description: Use when the user requests a design or implementation plan for failover between model providers.
---

# Plan failover between model providers

## What this skill does

Produce a repository-grounded plan for failover between model providers, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: fallback preserves the task contract and privacy scope. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for failover between model providers. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for provider outage and incompatible output, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove fallback preserves the task contract and privacy scope.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
