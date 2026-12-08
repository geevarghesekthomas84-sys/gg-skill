---
name: gg-password-reset-test
description: Use when adding or evaluating automated tests for account recovery token flow.
---

# Test account recovery token flow

Identify the public behavior of account recovery token flow and the project's actual test runner. Build cases that can fail when this invariant breaks: reset tokens are single-use and expire. Include consumed token and account enumeration, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
