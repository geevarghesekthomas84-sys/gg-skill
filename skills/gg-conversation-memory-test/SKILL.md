---
name: gg-conversation-memory-test
description: Use when adding or evaluating automated tests for retention of long-running agent context.
---

# Test retention of long-running agent context

## What this skill does

Create tests that detect a meaningful failure in retention of long-running agent context.

## How to think

Assert public behavior rather than private call order. A useful test must fail when stored memory can be corrected or removed breaks. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and stale preference and deletion request; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of stored memory can be corrected or removed and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
