---
name: gg-cdc-pipelines-test
description: Use when adding or evaluating automated tests for change-data-capture consumers.
---

# Test change-data-capture consumers

Identify the public behavior of change-data-capture consumers and the project's actual test runner. Build cases that can fail when this invariant breaks: replayed events cannot corrupt materialized state. Include duplicate and out-of-order change, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
