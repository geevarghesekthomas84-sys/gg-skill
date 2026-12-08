---
name: gg-import-pipelines-plan
description: Use when the user requests a design or implementation plan for CSV and JSON ingestion.
---

# Plan CSV and JSON ingestion

Inspect the existing entry points, contracts, and tests for CSV and JSON ingestion. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: bad rows are reported without corrupting accepted rows. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include mixed valid and invalid batch. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
