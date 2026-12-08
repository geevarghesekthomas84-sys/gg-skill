---
name: gg-structured-output-test
description: Use when adding or evaluating automated tests for model responses constrained to a schema.
---

# Test model responses constrained to a schema

Identify the public behavior of model responses constrained to a schema and the project's actual test runner. Build cases that can fail when this invariant breaks: invalid output cannot cross the application boundary. Include truncated JSON and extra fields, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
