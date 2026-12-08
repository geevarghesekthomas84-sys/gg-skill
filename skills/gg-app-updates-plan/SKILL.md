---
name: gg-app-updates-plan
description: Use when the user requests a design or implementation plan for migration across installed app versions.
---

# Plan migration across installed app versions

## What this skill does

Produce a repository-grounded plan for migration across installed app versions, without changing code on a planning-only request.

## How to think

Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: older on-device data opens after upgrade. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Read the request, project instructions, entry points, and relevant tests for migration across installed app versions. Trace one current path end to end.
2. Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.
3. Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.
4. Order the work into executable steps. Include acceptance checks for version skip and rollback, a normal path, and the most relevant failure path.

## Done when

A reader can identify where to start, what to change, and how to prove older on-device data opens after upgrade.

## What to deliver

Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.
