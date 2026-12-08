---
name: gg-keyboard-navigation-docs
description: Use when writing or updating documentation for keyboard navigation across interactive controls.
---

# Document keyboard navigation across interactive controls

## What this skill does

Help the intended reader complete a real task involving keyboard navigation across interactive controls.

## How to think

Use the implementation as the source of truth. Explain focus order follows the visible task flow in reader-facing terms rather than repeating internal code comments. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Identify the reader, task, existing documentation location, and current implemented behavior.
2. Verify names, commands, defaults, outputs, and failure behavior for keyboard navigation across interactive controls against code or executable help.
3. Write the shortest working path, a minimal example, and recovery guidance covering Tab and Shift+Tab paths. Link detailed references instead of copying them.
4. Run harmless examples where possible and check links and paths. Label behavior that could not be verified.

## Done when

A reader can complete the task and understand the constraint focus order follows the visible task flow.

## What to deliver

Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.
