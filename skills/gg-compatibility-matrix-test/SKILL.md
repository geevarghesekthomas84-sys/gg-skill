---
name: gg-compatibility-matrix-test
description: Use when adding or evaluating automated tests for tests across supported runtimes and clients.
---

# Test tests across supported runtimes and clients

Identify the public behavior of tests across supported runtimes and clients and the project's actual test runner. Build cases that can fail when this invariant breaks: declared support has a passing representative check. Include old client and latest runtime, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
