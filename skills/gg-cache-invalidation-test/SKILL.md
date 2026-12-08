---
name: gg-cache-invalidation-test
description: Use when adding or evaluating automated tests for derived data cache freshness.
---

# Test derived data cache freshness

Identify the public behavior of derived data cache freshness and the project's actual test runner. Build cases that can fail when this invariant breaks: mutations invalidate every affected cache key. Include write then read through cache, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
