---
name: gg-audit-logging-test
description: Use when adding or evaluating automated tests for security event records.
---

# Test security event records

## What this skill does

Create tests that detect a meaningful failure in security event records.

## How to think

Assert public behavior rather than private call order. A useful test must fail when events identify action and actor without storing secrets breaks. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and failed login and permission denial; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of events identify action and actor without storing secrets and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
