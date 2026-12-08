---
name: gg-transaction-boundaries-test
description: Use when adding or evaluating automated tests for atomic multi-record changes.
---

# Test atomic multi-record changes

## What this skill does

Create tests that detect a meaningful failure in atomic multi-record changes.

## How to think

Assert public behavior rather than private call order. A useful test must fail when partial failure leaves no half-applied business operation breaks. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and failure between writes; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of partial failure leaves no half-applied business operation and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
