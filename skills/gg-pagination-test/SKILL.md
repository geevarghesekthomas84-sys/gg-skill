---
name: gg-pagination-test
description: Use when adding or evaluating automated tests for cursor pagination of changing collections.
---

# Test cursor pagination of changing collections

## What this skill does

Create tests that detect a meaningful failure in cursor pagination of changing collections.

## How to think

Assert public behavior rather than private call order. A useful test must fail when items are not silently skipped or repeated across pages breaks. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and insert between page requests; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of items are not silently skipped or repeated across pages and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
