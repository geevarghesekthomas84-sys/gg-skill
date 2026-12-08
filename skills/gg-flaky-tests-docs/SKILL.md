---
name: gg-flaky-tests-docs
description: Use when writing or updating documentation for nondeterministic test diagnosis.
---

# Document nondeterministic test diagnosis

Identify the reader and the task they need to complete with nondeterministic test diagnosis. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: retries do not hide the underlying race.

Provide a minimal example and a troubleshooting case covering seed time and scheduling isolation. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
