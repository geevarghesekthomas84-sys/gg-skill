---
name: gg-internationalization-test
description: Use when adding or evaluating automated tests for translated interface strings and plural rules.
---

# Test translated interface strings and plural rules

Identify the public behavior of translated interface strings and plural rules and the project's actual test runner. Build cases that can fail when this invariant breaks: missing translations never hide required actions. Include plural counts and fallback locale, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
