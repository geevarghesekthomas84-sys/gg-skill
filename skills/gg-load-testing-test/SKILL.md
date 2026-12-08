---
name: gg-load-testing-test
description: Use when adding or evaluating automated tests for capacity tests under realistic traffic.
---

# Test capacity tests under realistic traffic

Identify the public behavior of capacity tests under realistic traffic and the project's actual test runner. Build cases that can fail when this invariant breaks: load generators report errors as well as throughput. Include ramp-up and saturation, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
