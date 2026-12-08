---
name: gg-contract-tests-test
description: Use when adding or evaluating automated tests for consumer and provider contracts.
---

# Test consumer and provider contracts

Identify the public behavior of consumer and provider contracts and the project's actual test runner. Build cases that can fail when this invariant breaks: both sides agree on required fields and error behavior. Include old and new schema fixtures, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
