---
name: gg-versioning-test
description: Use when adding or evaluating automated tests for compatible API version evolution.
---

# Test compatible API version evolution

Identify the public behavior of compatible API version evolution and the project's actual test runner. Build cases that can fail when this invariant breaks: old clients keep their documented response contract. Include old and new client fixtures, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
