---
name: gg-permission-design-test
description: Use when adding or evaluating automated tests for least-privilege service permissions.
---

# Test least-privilege service permissions

Identify the public behavior of least-privilege service permissions and the project's actual test runner. Build cases that can fail when this invariant breaks: a role can perform required tasks but not adjacent privileged tasks. Include allow and deny matrix, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
