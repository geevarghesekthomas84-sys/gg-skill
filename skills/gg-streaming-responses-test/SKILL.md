---
name: gg-streaming-responses-test
description: Use when adding or evaluating automated tests for incremental API response delivery.
---

# Test incremental API response delivery

Identify the public behavior of incremental API response delivery and the project's actual test runner. Build cases that can fail when this invariant breaks: client cancellation releases server resources. Include large response and early disconnect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
