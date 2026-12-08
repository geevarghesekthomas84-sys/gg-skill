---
name: gg-optimistic-ui-test
description: Use when adding or evaluating automated tests for immediate UI updates before server confirmation.
---

# Test immediate UI updates before server confirmation

Identify the public behavior of immediate UI updates before server confirmation and the project's actual test runner. Build cases that can fail when this invariant breaks: a failed mutation restores the correct prior state. Include concurrent edits and rejected response, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
