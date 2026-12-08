---
name: gg-protocol-adapters-plan
description: Use when the user requests a design or implementation plan for translation between transport and domain models.
---

# Plan translation between transport and domain models

Inspect the existing entry points, contracts, and tests for translation between transport and domain models. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: domain rules stay independent of protocol details. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include HTTP and queue inputs. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
