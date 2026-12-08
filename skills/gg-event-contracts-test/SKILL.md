---
name: gg-event-contracts-test
description: Use when adding or evaluating automated tests for domain event schemas and consumers.
---

# Test domain event schemas and consumers

Identify the public behavior of domain event schemas and consumers and the project's actual test runner. Build cases that can fail when this invariant breaks: old consumers tolerate additive event changes. Include replay old and new payloads, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
