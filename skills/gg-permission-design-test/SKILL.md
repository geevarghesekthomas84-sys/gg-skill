---
name: gg-permission-design-test
description: Use when adding or evaluating automated tests for least-privilege service permissions.
---

# Test least-privilege service permissions

## What this skill does

Create tests that detect a meaningful failure in least-privilege service permissions.

## How to think

Assert public behavior rather than private call order. A useful test must fail when a role can perform required tasks but not adjacent privileged tasks breaks. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and allow and deny matrix; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of a role can perform required tasks but not adjacent privileged tasks and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
