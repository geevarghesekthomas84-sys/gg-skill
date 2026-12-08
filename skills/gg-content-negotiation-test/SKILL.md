---
name: gg-content-negotiation-test
description: Use when adding or evaluating automated tests for request and response media types.
---

# Test request and response media types

Identify the public behavior of request and response media types and the project's actual test runner. Build cases that can fail when this invariant breaks: unsupported representations fail with a stable contract. Include missing Accept and wrong Content-Type, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
