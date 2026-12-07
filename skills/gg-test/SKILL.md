---
name: gg-test
description: Add meaningful automated tests or investigate test coverage gaps for specified behavior. Use when the user asks for tests, regression coverage, or a test strategy tied to code.
---

# Test observable behavior

Identify the public contract and existing test runner. Map the requested behavior
to normal, boundary, and failure cases. Prioritize paths where a wrong result would
matter; coverage percentage alone is not evidence of useful assertions.

Use the lowest layer that can observe the contract. Prefer real local components
for interactions under test, with explicit fakes at external network, time, or
randomness boundaries. Keep fixtures minimal and isolate filesystem tests in
temporary directories with cleanup. Do not rely on developer credentials.

For a regression, demonstrate that the test detects the old behavior when practical.
For a new feature, confirm that failures are due to absent behavior rather than a
broken setup. Test public results and meaningful invariants, not private call order
unless order itself is the contract.

Run the added tests and related suite. Report cases covered, actual results, and
known exclusions. If a test is flaky, investigate its nondeterministic dependency
instead of masking the failure with broad retries.
