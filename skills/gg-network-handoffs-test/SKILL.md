---
name: gg-network-handoffs-test
description: Use when adding or evaluating automated tests for connectivity changes between networks.
---

# Test connectivity changes between networks

## What this skill does

Create tests that detect a meaningful failure in connectivity changes between networks.

## How to think

Assert public behavior rather than private call order. A useful test must fail when in-flight writes are resolved before retry breaks. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and Wi-Fi to cellular transition; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of in-flight writes are resolved before retry and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
