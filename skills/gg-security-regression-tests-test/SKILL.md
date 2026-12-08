---
name: gg-security-regression-tests-test
description: Use when adding or evaluating automated tests for tests for fixed authorization defects.
---

# Test tests for fixed authorization defects

Identify the public behavior of tests for fixed authorization defects and the project's actual test runner. Build cases that can fail when this invariant breaks: a test proves the previous exploit no longer works. Include cross-identity request and permitted request, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
