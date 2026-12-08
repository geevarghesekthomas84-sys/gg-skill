---
name: gg-api-design-test
description: Use when adding or evaluating automated tests for public interface design.
---

# Test public interface design

Identify the public behavior of public interface design and the project's actual test runner. Build cases that can fail when this invariant breaks: callers can handle errors without parsing message text. Include consumer examples and error cases, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
