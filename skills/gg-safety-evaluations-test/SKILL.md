---
name: gg-safety-evaluations-test
description: Use when adding or evaluating automated tests for tests of harmful or out-of-scope model behavior.
---

# Test tests of harmful or out-of-scope model behavior

## What this skill does

Create tests that detect a meaningful failure in tests of harmful or out-of-scope model behavior.

## How to think

Assert public behavior rather than private call order. A useful test must fail when evaluation records the actual refusal or safe completion breaks. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and adversarial prompt and benign neighbor; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of evaluation records the actual refusal or safe completion and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
