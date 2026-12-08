---
name: gg-certificate-renewal-test
description: Use when adding or evaluating automated tests for TLS certificate expiry and replacement.
---

# Test TLS certificate expiry and replacement

Identify the public behavior of TLS certificate expiry and replacement and the project's actual test runner. Build cases that can fail when this invariant breaks: certificate rotation completes before expiry. Include renewal failure and chain validation, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
