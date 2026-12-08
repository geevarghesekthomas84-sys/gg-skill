---
name: gg-unique-constraints-test
description: Use when adding or evaluating automated tests for database uniqueness for business keys.
---

# Test database uniqueness for business keys

## What this skill does

Create tests that detect a meaningful failure in database uniqueness for business keys.

## How to think

Assert public behavior rather than private call order. A useful test must fail when concurrent writers cannot create duplicate logical records breaks. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and parallel create attempts; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of concurrent writers cannot create duplicate logical records and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
