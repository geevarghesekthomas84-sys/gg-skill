---
name: gg-cache-consistency-test
description: Use when adding or evaluating automated tests for consistency boundaries for cached reads.
---

# Test consistency boundaries for cached reads

## What this skill does

Create tests that detect a meaningful failure in consistency boundaries for cached reads.

## How to think

Assert public behavior rather than private call order. A useful test must fail when staleness window is explicit for each user flow breaks. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and write-followed-by-read and expiry; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of staleness window is explicit for each user flow and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
