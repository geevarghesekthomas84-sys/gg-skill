---
name: gg-graphql-resolvers-plan
description: Use when the user requests a design or implementation plan for GraphQL field resolution and permissions.
---

# Plan GraphQL field resolution and permissions

Inspect the existing entry points, contracts, and tests for GraphQL field resolution and permissions. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: nested fields enforce the same object access rules. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include nested unauthorized field and batching. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
