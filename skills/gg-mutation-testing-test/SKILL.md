---
name: gg-mutation-testing-test
description: Use when adding or evaluating automated tests for verification that assertions catch regressions.
---

# Test verification that assertions catch regressions

## What this skill does

Create tests that detect a meaningful failure in verification that assertions catch regressions.

## How to think

Assert public behavior rather than private call order. A useful test must fail when surviving mutations are inspected before claiming coverage breaks. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and changed branch and surviving mutant; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of surviving mutations are inspected before claiming coverage and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
