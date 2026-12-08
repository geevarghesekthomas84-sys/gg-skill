---
name: gg-ssrf-defense-test
description: Use when adding or evaluating automated tests for server-side URL fetching.
---

# Test server-side URL fetching

Identify the public behavior of server-side URL fetching and the project's actual test runner. Build cases that can fail when this invariant breaks: untrusted URLs cannot reach private addresses or metadata services. Include redirect and DNS changes, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
