---
name: gg-materialized-views-test
description: Use when adding or evaluating automated tests for derived database views and refresh.
---

# Test derived database views and refresh

Identify the public behavior of derived database views and refresh and the project's actual test runner. Build cases that can fail when this invariant breaks: refresh produces a coherent snapshot for readers. Include concurrent source writes, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
