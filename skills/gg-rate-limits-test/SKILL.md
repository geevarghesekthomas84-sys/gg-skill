---
name: gg-rate-limits-test
description: Use when adding or evaluating automated tests for per-identity request limits.
---

# Test per-identity request limits

Identify the public behavior of per-identity request limits and the project's actual test runner. Build cases that can fail when this invariant breaks: one client cannot consume another client's budget. Include burst reset and concurrent callers, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
