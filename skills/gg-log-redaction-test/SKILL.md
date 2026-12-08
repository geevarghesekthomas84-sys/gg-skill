---
name: gg-log-redaction-test
description: Use when adding or evaluating automated tests for removal of secrets from telemetry.
---

# Test removal of secrets from telemetry

Identify the public behavior of removal of secrets from telemetry and the project's actual test runner. Build cases that can fail when this invariant breaks: structured logs never serialize configured secret fields. Include nested payload and exception, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
