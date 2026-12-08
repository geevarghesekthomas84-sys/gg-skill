---
name: gg-query-performance-test
description: Use when adding or evaluating automated tests for query plans for high-volume reads.
---

# Test query plans for high-volume reads

Identify the public behavior of query plans for high-volume reads and the project's actual test runner. Build cases that can fail when this invariant breaks: performance work preserves returned records and ordering. Include plan and result comparison, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
