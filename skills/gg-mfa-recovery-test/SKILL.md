---
name: gg-mfa-recovery-test
description: Use when adding or evaluating automated tests for multi-factor recovery codes and fallback.
---

# Test multi-factor recovery codes and fallback

## What this skill does

Create tests that detect a meaningful failure in multi-factor recovery codes and fallback.

## How to think

Assert public behavior rather than private call order. A useful test must fail when one recovery code cannot be redeemed twice breaks. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and concurrent redemption and lockout; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of one recovery code cannot be redeemed twice and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
