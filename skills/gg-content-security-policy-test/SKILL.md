---
name: gg-content-security-policy-test
description: Use when adding or evaluating automated tests for browser script policy.
---

# Test browser script policy

Identify the public behavior of browser script policy and the project's actual test runner. Build cases that can fail when this invariant breaks: untrusted markup cannot introduce executable script. Include inline script and allowed assets, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
