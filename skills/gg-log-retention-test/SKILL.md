---
name: gg-log-retention-test
description: Use when adding or evaluating automated tests for operational log storage lifecycle.
---

# Test operational log storage lifecycle

## What this skill does

Create tests that detect a meaningful failure in operational log storage lifecycle.

## How to think

Assert public behavior rather than private call order. A useful test must fail when retention removes expired logs without deleting active evidence breaks. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and expiry boundary and incident hold; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of retention removes expired logs without deleting active evidence and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
