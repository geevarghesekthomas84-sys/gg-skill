---
name: gg-canary-rollout-test
description: Use when adding or evaluating automated tests for progressive deployment to small cohorts.
---

# Test progressive deployment to small cohorts

Identify the public behavior of progressive deployment to small cohorts and the project's actual test runner. Build cases that can fail when this invariant breaks: rollback triggers before widespread user impact. Include bad canary and healthy baseline, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
