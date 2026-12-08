---
name: gg-test
description: Add meaningful automated tests or investigate test coverage gaps for specified behavior. Use when the user asks for tests, regression coverage, or a test strategy tied to code.
---

# Test observable behavior

## What this skill does

Add tests that detect a meaningful failure in the requested behavior.

## How to think

Choose the observable contract and the lowest layer that can verify it. Coverage
percentage and private call-order assertions alone do not establish correctness.

## Workflow

1. Identify the public behavior, existing runner, and highest-impact failure path.
2. Choose normal, boundary, and failure cases; state what each case proves.
3. Use real local components where useful and fakes at external network, time, or
   randomness boundaries. Isolate temporary files and avoid developer credentials.
4. For a regression, confirm the test detects old behavior when practical. Run the
   new tests and related suite; investigate flaky dependencies rather than retrying.

## Done when

The tests fail for the wrong behavior and pass for the intended result. Report
covered cases, commands and results, and meaningful exclusions.
