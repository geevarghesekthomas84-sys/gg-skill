---
name: gg-client-retries-test
description: Use when adding or evaluating automated tests for outbound API retries and backoff.
---

# Test outbound API retries and backoff

Identify the public behavior of outbound API retries and backoff and the project's actual test runner. Build cases that can fail when this invariant breaks: retries occur only for operations safe to repeat. Include rate limit and non-idempotent write, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
