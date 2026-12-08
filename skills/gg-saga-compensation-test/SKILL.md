---
name: gg-saga-compensation-test
description: Use when adding or evaluating automated tests for multi-step distributed transactions.
---

# Test multi-step distributed transactions

Identify the public behavior of multi-step distributed transactions and the project's actual test runner. Build cases that can fail when this invariant breaks: partial completion has a defined recovery path. Include failure after external side effect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
