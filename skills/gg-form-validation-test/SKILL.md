---
name: gg-form-validation-test
description: Use when adding or evaluating automated tests for client-side form validation and server error display.
---

# Test client-side form validation and server error display

Identify the public behavior of client-side form validation and server error display and the project's actual test runner. Build cases that can fail when this invariant breaks: never discard entered values after validation fails. Include invalid and valid submissions, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
