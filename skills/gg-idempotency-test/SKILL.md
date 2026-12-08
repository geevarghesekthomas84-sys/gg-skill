---
name: gg-idempotency-test
description: Use when adding or evaluating automated tests for idempotent write endpoints.
---

# Test idempotent write endpoints

Identify the public behavior of idempotent write endpoints and the project's actual test runner. Build cases that can fail when this invariant breaks: repeated keys do not duplicate side effects. Include retry the same request, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
