---
name: gg-search-suggestions-test
description: Use when adding or evaluating automated tests for asynchronous search suggestions.
---

# Test asynchronous search suggestions

Identify the public behavior of asynchronous search suggestions and the project's actual test runner. Build cases that can fail when this invariant breaks: late responses cannot replace newer query results. Include out-of-order responses and empty query, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
