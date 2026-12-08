---
name: gg-dependency-review-docs
description: Use when writing or updating documentation for third-party dependency updates.
---

# Document third-party dependency updates

Identify the reader and the task they need to complete with third-party dependency updates. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: upgrades preserve behavior and use verified advisories.

Provide a minimal example and a troubleshooting case covering lockfile diff and focused tests. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
