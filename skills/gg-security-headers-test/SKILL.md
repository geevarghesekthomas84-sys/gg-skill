---
name: gg-security-headers-test
description: Use when adding or evaluating automated tests for HTTP response hardening headers.
---

# Test HTTP response hardening headers

## What this skill does

Create tests that detect a meaningful failure in HTTP response hardening headers.

## How to think

Assert public behavior rather than private call order. A useful test must fail when sensitive responses cannot be cached by shared intermediaries breaks. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and redirect and authenticated page; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of sensitive responses cannot be cached by shared intermediaries and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
