---
name: gg-observability-test
description: Use when adding or evaluating automated tests for logs metrics and traces for a service.
---

# Test logs metrics and traces for a service

Identify the public behavior of logs metrics and traces for a service and the project's actual test runner. Build cases that can fail when this invariant breaks: a request can be followed without exposing private data. Include trace across a failure, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
