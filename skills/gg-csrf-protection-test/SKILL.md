---
name: gg-csrf-protection-test
description: Use when adding or evaluating automated tests for browser state-changing requests.
---

# Test browser state-changing requests

Identify the public behavior of browser state-changing requests and the project's actual test runner. Build cases that can fail when this invariant breaks: cross-site requests cannot reuse ambient credentials. Include missing and valid token, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
