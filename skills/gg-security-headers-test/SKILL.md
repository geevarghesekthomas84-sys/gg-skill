---
name: gg-security-headers-test
description: Use when adding or evaluating automated tests for HTTP response hardening headers.
---

# Test HTTP response hardening headers

Identify the public behavior of HTTP response hardening headers and the project's actual test runner. Build cases that can fail when this invariant breaks: sensitive responses cannot be cached by shared intermediaries. Include redirect and authenticated page, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
