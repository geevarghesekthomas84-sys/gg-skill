---
name: gg-mutation-testing-docs
description: Use when writing or updating documentation for verification that assertions catch regressions.
---

# Document verification that assertions catch regressions

Identify the reader and the task they need to complete with verification that assertions catch regressions. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: surviving mutations are inspected before claiming coverage.

Provide a minimal example and a troubleshooting case covering changed branch and surviving mutant. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
