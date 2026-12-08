---
name: gg-request-timeouts-test
description: Use when adding or evaluating automated tests for server and upstream request deadlines.
---

# Test server and upstream request deadlines

Identify the public behavior of server and upstream request deadlines and the project's actual test runner. Build cases that can fail when this invariant breaks: timed-out work does not keep mutating state unnoticed. Include upstream hang and client disconnect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
