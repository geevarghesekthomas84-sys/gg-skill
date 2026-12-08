---
name: gg-module-boundaries-test
description: Use when adding or evaluating automated tests for dependency boundaries between modules.
---

# Test dependency boundaries between modules

## What this skill does

Create tests that detect a meaningful failure in dependency boundaries between modules.

## How to think

Assert public behavior rather than private call order. A useful test must fail when business logic does not depend on transport details breaks. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.
2. Choose a normal case, a boundary or failure case, and dependency graph and focused import test; state what each case proves.
3. Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.
4. Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.

## Done when

The tests detect violations of business logic does not depend on transport details and pass for the intended behavior.

## What to deliver

Report cases covered, test commands and results, and behavior or environments still untested.
