---
name: gg-webhooks-test
description: Use when adding or evaluating automated tests for incoming webhook processing.
---

# Test incoming webhook processing

Identify the public behavior of incoming webhook processing and the project's actual test runner. Build cases that can fail when this invariant breaks: unverified or duplicate deliveries do not mutate state. Include bad signature and duplicate delivery, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
