---
name: gg-configuration-drift-test
description: Use when adding or evaluating automated tests for configuration consistency across environments.
---

# Test configuration consistency across environments

## What this skill does

Create tests that detect a meaningful failure in configuration consistency across environments.

## How to think

Assert public behavior rather than private call order. A useful test must fail when secrets and environment-specific values stay out of shared files breaks. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and diff staging and production; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of secrets and environment-specific values stay out of shared files and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
