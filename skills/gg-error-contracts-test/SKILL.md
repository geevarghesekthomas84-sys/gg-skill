---
name: gg-error-contracts-test
description: Use when adding or evaluating automated tests for structured API errors.
---

# Test structured API errors

Identify the public behavior of structured API errors and the project's actual test runner. Build cases that can fail when this invariant breaks: private stack traces never reach clients. Include validation and internal failures, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
