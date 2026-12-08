---
name: gg-safety-evaluations-test
description: Use when adding or evaluating automated tests for tests of harmful or out-of-scope model behavior.
---

# Test tests of harmful or out-of-scope model behavior

Identify the public behavior of tests of harmful or out-of-scope model behavior and the project's actual test runner. Build cases that can fail when this invariant breaks: evaluation records the actual refusal or safe completion. Include adversarial prompt and benign neighbor, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
