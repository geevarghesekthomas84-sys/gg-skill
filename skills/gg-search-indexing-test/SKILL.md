---
name: gg-search-indexing-test
description: Use when adding or evaluating automated tests for index synchronization from primary records.
---

# Test index synchronization from primary records

Identify the public behavior of index synchronization from primary records and the project's actual test runner. Build cases that can fail when this invariant breaks: deletes and updates eventually converge in search. Include update delete and replay, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
