---
name: gg-conditional-requests-test
description: Use when adding or evaluating automated tests for ETag and conditional HTTP operations.
---

# Test ETag and conditional HTTP operations

Identify the public behavior of ETag and conditional HTTP operations and the project's actual test runner. Build cases that can fail when this invariant breaks: stale clients cannot overwrite a newer representation. Include If-Match conflict and unchanged read, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
