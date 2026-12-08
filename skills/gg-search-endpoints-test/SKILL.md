---
name: gg-search-endpoints-test
description: Use when adding or evaluating automated tests for filtered search APIs.
---

# Test filtered search APIs

Identify the public behavior of filtered search APIs and the project's actual test runner. Build cases that can fail when this invariant breaks: filters and sort order are deterministic across pages. Include combined filters and equal sort keys, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
