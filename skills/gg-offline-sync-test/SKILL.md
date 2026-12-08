---
name: gg-offline-sync-test
description: Use when adding or evaluating automated tests for offline edits and reconciliation.
---

# Test offline edits and reconciliation

Identify the public behavior of offline edits and reconciliation and the project's actual test runner. Build cases that can fail when this invariant breaks: conflicts preserve user intent and are visible. Include concurrent offline edits, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
