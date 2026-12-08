---
name: gg-transaction-boundaries-test
description: Use when adding or evaluating automated tests for atomic multi-record changes.
---

# Test atomic multi-record changes

Identify the public behavior of atomic multi-record changes and the project's actual test runner. Build cases that can fail when this invariant breaks: partial failure leaves no half-applied business operation. Include failure between writes, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
