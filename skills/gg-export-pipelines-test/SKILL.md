---
name: gg-export-pipelines-test
description: Use when adding or evaluating automated tests for large data exports.
---

# Test large data exports

## What this skill does

Create tests that detect a meaningful failure in large data exports.

## How to think

Assert public behavior rather than private call order. A useful test must fail when exported rows match the requested scope and stable ordering breaks. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and multi-page export and cancellation; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of exported rows match the requested scope and stable ordering and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
