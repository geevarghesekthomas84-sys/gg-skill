---
name: gg-security-regression-tests-docs
description: Use when writing or updating documentation for tests for fixed authorization defects.
---

# Document tests for fixed authorization defects

Identify the reader and the task they need to complete with tests for fixed authorization defects. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: a test proves the previous exploit no longer works.

Provide a minimal example and a troubleshooting case covering cross-identity request and permitted request. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
