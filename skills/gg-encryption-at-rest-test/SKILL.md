---
name: gg-encryption-at-rest-test
description: Use when adding or evaluating automated tests for application-level data encryption.
---

# Test application-level data encryption

## What this skill does

Create tests that detect a meaningful failure in application-level data encryption.

## How to think

Assert public behavior rather than private call order. A useful test must fail when key rotation preserves access to existing ciphertext breaks. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and old key and corrupted ciphertext; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of key rotation preserves access to existing ciphertext and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
