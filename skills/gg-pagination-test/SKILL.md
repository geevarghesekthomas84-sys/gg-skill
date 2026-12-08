---
name: gg-pagination-test
description: Use when adding or evaluating automated tests for cursor pagination of changing collections.
---

# Test cursor pagination of changing collections

Identify the public behavior of cursor pagination of changing collections and the project's actual test runner. Build cases that can fail when this invariant breaks: items are not silently skipped or repeated across pages. Include insert between page requests, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
