---
name: gg-property-tests-docs
description: Use when writing or updating documentation for generated invariant checks.
---

# Document generated invariant checks

Identify the reader and the task they need to complete with generated invariant checks. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: generators include boundary and shrinking cases.

Provide a minimal example and a troubleshooting case covering seed replay of a failure. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
