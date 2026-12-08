---
name: gg-long-running-jobs-test
description: Use when adding or evaluating automated tests for asynchronous job status APIs.
---

# Test asynchronous job status APIs

Identify the public behavior of asynchronous job status APIs and the project's actual test runner. Build cases that can fail when this invariant breaks: clients can distinguish queued running failed and complete. Include polling and retry after failure, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
