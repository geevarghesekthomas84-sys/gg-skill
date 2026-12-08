---
name: gg-mobile-device-matrix-test
description: Use when adding or evaluating automated tests for tests across device capabilities.
---

# Test tests across device capabilities

## What this skill does

Create tests that detect a meaningful failure in tests across device capabilities.

## How to think

Assert public behavior rather than private call order. A useful test must fail when critical flows work on the minimum supported device breaks. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and low memory and denied permission; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of critical flows work on the minimum supported device and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
