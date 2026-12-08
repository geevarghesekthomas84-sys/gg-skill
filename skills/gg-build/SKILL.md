---
name: gg-build
description: Implement a feature or approved change across an existing codebase and verify its acceptance criteria. Use for building behavior, not planning-only requests or read-only reviews.
---

# Build a working change

## What this skill does

Implement the requested observable behavior as a complete change in the existing project.

## How to think

Follow one current path from input to result. Reuse the owning component and its
contracts before adding abstraction. Preserve unrelated user work and behavior.

## Workflow

1. Inspect the working tree, nearest implementation, callers, tests, build scripts,
   and lockfile. State the behavior to change.
2. Implement the smallest complete path. Keep validation, business rules,
   persistence, and user-facing errors consistent at their boundaries.
3. Add a regression check at a layer that observes the behavior, not private call
   order. Exercise normal and relevant failure paths.
4. Run focused checks and relevant build, type, and test commands. Inspect the final
   diff for unintended edits, debug artifacts, missing errors, and docs drift.

## Done when

The requested behavior works and the checks support that claim. For UI changes,
exercise the interaction in an available runtime when possible. Report changed
behavior, results, and limits. Publish or deploy only when requested.
