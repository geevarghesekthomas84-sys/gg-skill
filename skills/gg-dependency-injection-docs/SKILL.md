---
name: gg-dependency-injection-docs
description: Use when writing or updating documentation for replaceable external dependencies.
---

# Document replaceable external dependencies

Identify the reader and the task they need to complete with replaceable external dependencies. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: production wiring and test wiring share one contract.

Provide a minimal example and a troubleshooting case covering startup and fake implementation. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
