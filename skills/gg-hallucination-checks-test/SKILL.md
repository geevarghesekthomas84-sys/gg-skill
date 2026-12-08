---
name: gg-hallucination-checks-test
description: Use when adding or evaluating automated tests for verification of generated factual claims.
---

# Test verification of generated factual claims

## What this skill does

Create tests that detect a meaningful failure in verification of generated factual claims.

## How to think

Assert public behavior rather than private call order. A useful test must fail when unsupported claims are flagged before publication breaks. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and missing citation and contradicted source; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of unsupported claims are flagged before publication and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
