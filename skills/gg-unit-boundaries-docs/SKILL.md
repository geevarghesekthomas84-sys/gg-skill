---
name: gg-unit-boundaries-docs
description: Use when writing or updating documentation for pure business logic tests.
---

# Document pure business logic tests

Identify the reader and the task they need to complete with pure business logic tests. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: tests assert public results rather than internal call order.

Provide a minimal example and a troubleshooting case covering boundary and invalid inputs. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
