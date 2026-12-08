---
name: gg-partition-management-test
description: Use when adding or evaluating automated tests for table partition creation and pruning.
---

# Test table partition creation and pruning

Identify the public behavior of table partition creation and pruning and the project's actual test runner. Build cases that can fail when this invariant breaks: boundary records land in a queryable partition. Include month rollover and missing partition, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
