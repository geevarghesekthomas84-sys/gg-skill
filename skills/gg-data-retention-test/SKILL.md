---
name: gg-data-retention-test
description: Use when adding or evaluating automated tests for expiry and deletion of stored records.
---

# Test expiry and deletion of stored records

Identify the public behavior of expiry and deletion of stored records and the project's actual test runner. Build cases that can fail when this invariant breaks: deletion respects legal holds and related references. Include boundary dates and held records, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
