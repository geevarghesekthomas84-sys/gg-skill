---
name: gg-feature-flags-test
description: Use when adding or evaluating automated tests for controlled feature rollout.
---

# Test controlled feature rollout

Identify the public behavior of controlled feature rollout and the project's actual test runner. Build cases that can fail when this invariant breaks: turning a flag off restores the old path safely. Include on off and partial rollout, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
