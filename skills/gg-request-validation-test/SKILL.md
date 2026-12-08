---
name: gg-request-validation-test
description: Use when adding or evaluating automated tests for HTTP request parsing and schema validation.
---

# Test HTTP request parsing and schema validation

Identify the public behavior of HTTP request parsing and schema validation and the project's actual test runner. Build cases that can fail when this invariant breaks: malformed input fails before domain mutation. Include missing wrong-type and extra fields, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
