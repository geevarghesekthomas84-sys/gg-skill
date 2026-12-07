# Project working agreements

## Orientation

Read the project README and package/build manifests before selecting commands.
Use the lockfile and existing scripts to identify the package manager and test runner.
Inspect the working tree before edits and preserve unrelated changes.

## Implementation

Keep changes scoped to the requested outcome. Follow neighboring code and existing
interfaces. If a change affects stored data or public APIs, explain compatibility
and migration needs before choosing the implementation.

## Verification

Run the smallest checks that exercise changed behavior, then the relevant project
checks. Report actual results, skipped checks, and remaining uncertainty. A build
passing does not prove a user interaction works.

## gg workflows

Installed skills live in `.agents/skills/`. Use the `gg-plan` skill to shape a change,
`gg-build` to implement it, `gg-debug` to investigate a failure, and `gg-review`
for an evidence-based review. Use the host's skill picker or ask for a skill by name.
Skills guide work; they do not configure permissions, models, or automatic hooks.
