---
name: gg-module-boundaries-docs
description: Use when writing or updating documentation for dependency boundaries between modules.
---

# Document dependency boundaries between modules

Identify the reader and the task they need to complete with dependency boundaries between modules. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: business logic does not depend on transport details.

Provide a minimal example and a troubleshooting case covering dependency graph and focused import test. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
