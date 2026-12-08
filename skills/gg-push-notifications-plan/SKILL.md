---
name: gg-push-notifications-plan
description: Use when the user requests a design or implementation plan for push delivery and navigation.
---

# Plan push delivery and navigation

## What this skill does

Produce a repository-grounded plan for push delivery and navigation, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: duplicate pushes do not create duplicate actions. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for push delivery and navigation. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for permission denied and repeated payload, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove duplicate pushes do not create duplicate actions.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
