---
name: gg-soak-testing-docs
description: Use when writing or updating documentation for long-duration resource stability tests.
---

# Document long-duration resource stability tests

Identify the reader and the task they need to complete with long-duration resource stability tests. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: resource usage returns to baseline after traffic stops.

Provide a minimal example and a troubleshooting case covering memory growth and connection leak. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
