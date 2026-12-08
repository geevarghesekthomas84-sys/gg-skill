---
name: gg-soft-deletion-test
description: Use when adding or evaluating automated tests for logical deletion and restoration.
---

# Test logical deletion and restoration

Identify the public behavior of logical deletion and restoration and the project's actual test runner. Build cases that can fail when this invariant breaks: deleted records stay excluded from ordinary reads. Include restore and unique-key reuse, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
