---
name: gg-image-delivery-test
description: Use when adding or evaluating automated tests for responsive images and fallbacks.
---

# Test responsive images and fallbacks

Identify the public behavior of responsive images and fallbacks and the project's actual test runner. Build cases that can fail when this invariant breaks: failed media does not hide essential meaning. Include slow image and missing asset, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
