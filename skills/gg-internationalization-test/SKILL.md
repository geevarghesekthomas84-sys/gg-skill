---
name: gg-internationalization-test
description: Use when adding or evaluating automated tests for translated interface strings and plural rules.
---

# Test translated interface strings and plural rules

## What this skill does

Create tests that detect a meaningful failure in translated interface strings and plural rules.

## How to think

Assert public behavior rather than private call order. A useful test must fail when missing translations never hide required actions breaks. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and plural counts and fallback locale; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of missing translations never hide required actions and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
