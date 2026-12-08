---
name: gg-time-series-rollups-test
description: Use when adding or evaluating automated tests for aggregated time-series data.
---

# Test aggregated time-series data

Identify the public behavior of aggregated time-series data and the project's actual test runner. Build cases that can fail when this invariant breaks: rollups preserve boundary and timezone semantics. Include late event and daylight-saving change, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
