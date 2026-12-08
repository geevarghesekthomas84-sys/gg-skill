---
name: gg-input-sanitization-test
description: Use when adding or evaluating automated tests for untrusted rich text and HTML rendering.
---

# Test untrusted rich text and HTML rendering

Identify the public behavior of untrusted rich text and HTML rendering and the project's actual test runner. Build cases that can fail when this invariant breaks: sanitized content cannot execute active markup. Include encoded payload and allowed formatting, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
