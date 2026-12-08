---
name: gg-e2e-critical-paths-test
description: Use when adding or evaluating automated tests for end-to-end user journeys.
---

# Test end-to-end user journeys

## What this skill does

Create tests that detect a meaningful failure in end-to-end user journeys.

## How to think

Assert public behavior rather than private call order. A useful test must fail when a test fails when the visible workflow fails breaks. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and complete journey and failure step; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of a test fails when the visible workflow fails and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
