---
name: gg-command-query-separation-test
description: Use when adding or evaluating automated tests for separate read and write models.
---

# Test separate read and write models

Identify the public behavior of separate read and write models and the project's actual test runner. Build cases that can fail when this invariant breaks: read projections cannot authorize a write alone. Include stale projection and denied command, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
