---
name: gg-build
description: Implement a feature or approved change across an existing codebase and verify its acceptance criteria. Use for building behavior, not planning-only requests or read-only reviews.
---

# Build a working change

Establish the requested observable behavior and inspect the nearest existing flow.
Read the build scripts, lockfile, and relevant tests to choose the actual project
commands. Inspect the working tree and preserve overlapping user work.

Implement the smallest complete path through the system. Keep API validation,
business rules, persistence, and UI errors consistent at their boundaries. Reuse
existing components and conventions before creating another abstraction. For a
behavior change, add a regression test at the layer that can detect the failure;
avoid assertions that merely reproduce implementation details.

Run focused checks during implementation, then the relevant build, type, and test
commands. Inspect the final diff for debug artifacts, unintended file changes,
missing error handling, and documentation drift. For UI behavior, exercise the
interaction in the available runtime when possible and state if it was not exercised.

Report the resulting behavior, evidence from checks, and any remaining limitation.
Do not equate code completion with deployment or publish a release unless requested.
