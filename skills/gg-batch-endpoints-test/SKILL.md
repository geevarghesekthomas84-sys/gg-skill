---
name: gg-batch-endpoints-test
description: Use when adding or evaluating automated tests for multi-item API operations.
---

# Test multi-item API operations

Identify the public behavior of multi-item API operations and the project's actual test runner. Build cases that can fail when this invariant breaks: partial results identify exactly which items changed. Include mixed valid and invalid items, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
