---
name: gg-accessible-tables-test
description: Use when adding or evaluating automated tests for semantic data tables and sorting.
---

# Test semantic data tables and sorting

Identify the public behavior of semantic data tables and sorting and the project's actual test runner. Build cases that can fail when this invariant breaks: column headers and sort state are exposed to assistive technology. Include keyboard sort and screen reader labels, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
