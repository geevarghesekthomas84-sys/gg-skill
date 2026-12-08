---
name: gg-app-updates-test
description: Use when adding or evaluating automated tests for migration across installed app versions.
---

# Test migration across installed app versions

## What this skill does

Create tests that detect a meaningful failure in migration across installed app versions.

## How to think

Assert public behavior rather than private call order. A useful test must fail when older on-device data opens after upgrade breaks. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and version skip and rollback; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of older on-device data opens after upgrade and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
