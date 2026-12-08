---
name: gg-authentication-test
description: Use when adding or evaluating automated tests for session establishment and renewal.
---

# Test session establishment and renewal

Identify the public behavior of session establishment and renewal and the project's actual test runner. Build cases that can fail when this invariant breaks: expired or revoked credentials cannot create a valid session. Include expiry logout and replay, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
