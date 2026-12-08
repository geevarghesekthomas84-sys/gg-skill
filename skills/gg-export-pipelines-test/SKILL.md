---
name: gg-export-pipelines-test
description: Use when adding or evaluating automated tests for large data exports.
---

# Test large data exports

Identify the public behavior of large data exports and the project's actual test runner. Build cases that can fail when this invariant breaks: exported rows match the requested scope and stable ordering. Include multi-page export and cancellation, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
