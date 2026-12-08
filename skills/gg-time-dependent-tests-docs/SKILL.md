---
name: gg-time-dependent-tests-docs
description: Use when writing or updating documentation for deterministic tests of clocks and schedules.
---

# Document deterministic tests of clocks and schedules

Identify the reader and the task they need to complete with deterministic tests of clocks and schedules. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: test results do not depend on wall-clock timing.

Provide a minimal example and a troubleshooting case covering DST boundary and delayed callback. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
