---
name: gg-multi-tenancy-test
description: Use when adding or evaluating automated tests for tenant isolation in data and caches.
---

# Test tenant isolation in data and caches

Identify the public behavior of tenant isolation in data and caches and the project's actual test runner. Build cases that can fail when this invariant breaks: tenant identity scopes every read write and cache key. Include cross-tenant request matrix, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
