---
name: gg-audit-logging-test
description: Use when adding or evaluating automated tests for security event records.
---

# Test security event records

Identify the public behavior of security event records and the project's actual test runner. Build cases that can fail when this invariant breaks: events identify action and actor without storing secrets. Include failed login and permission denial, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
