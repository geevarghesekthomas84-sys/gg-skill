---
name: gg-conditional-requests-test
description: Use when adding or evaluating automated tests for ETag and conditional HTTP operations.
---

# Test ETag and conditional HTTP operations

## What this skill does

Create tests that detect a meaningful failure in ETag and conditional HTTP operations.

## How to think

Assert public behavior rather than private call order. A useful test must fail when stale clients cannot overwrite a newer representation breaks. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and If-Match conflict and unchanged read; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of stale clients cannot overwrite a newer representation and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
