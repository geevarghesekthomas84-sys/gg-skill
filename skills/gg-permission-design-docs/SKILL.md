---
name: gg-permission-design-docs
description: Use when writing or updating documentation for least-privilege service permissions.
---

# Document least-privilege service permissions

Identify the reader and the task they need to complete with least-privilege service permissions. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: a role can perform required tasks but not adjacent privileged tasks.

Provide a minimal example and a troubleshooting case covering allow and deny matrix. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
