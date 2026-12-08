---
name: gg-secret-handling-test
description: Use when adding or evaluating automated tests for credential loading and logging.
---

# Test credential loading and logging

## What this skill does

Create tests that detect a meaningful failure in credential loading and logging.

## How to think

Assert public behavior rather than private call order. A useful test must fail when secrets never appear in source logs or error responses breaks. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and startup failure and debug output; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of secrets never appear in source logs or error responses and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
