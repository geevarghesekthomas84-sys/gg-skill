---
name: gg-cache-consistency-test
description: Use when adding or evaluating automated tests for consistency boundaries for cached reads.
---

# Test consistency boundaries for cached reads

Identify the public behavior of consistency boundaries for cached reads and the project's actual test runner. Build cases that can fail when this invariant breaks: staleness window is explicit for each user flow. Include write-followed-by-read and expiry, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
