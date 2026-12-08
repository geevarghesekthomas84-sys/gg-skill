---
name: gg-localization-test
description: Use when adding or evaluating automated tests for locale-aware text and formatting.
---

# Test locale-aware text and formatting

Identify the public behavior of locale-aware text and formatting and the project's actual test runner. Build cases that can fail when this invariant breaks: translated content does not truncate essential controls. Include long strings and right-to-left layout, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
