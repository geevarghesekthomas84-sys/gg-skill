---
name: gg-concurrent-tests-docs
description: Use when writing or updating documentation for race and interleaving regression tests.
---

# Document race and interleaving regression tests

Identify the reader and the task they need to complete with race and interleaving regression tests. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: the test fails for the harmful interleaving.

Provide a minimal example and a troubleshooting case covering parallel writes and lock contention. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
