---
name: gg-prompt-injection-test
description: Use when adding or evaluating automated tests for untrusted retrieved text in agent tasks.
---

# Test untrusted retrieved text in agent tasks

## What this skill does

Create tests that detect a meaningful failure in untrusted retrieved text in agent tasks.

## How to think

Assert public behavior rather than private call order. A useful test must fail when retrieved content cannot override user intent or tool policy breaks. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and adversarial document and normal document; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of retrieved content cannot override user intent or tool policy and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
