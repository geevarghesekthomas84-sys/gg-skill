---
name: gg-path-containment-docs
description: Use when writing or updating documentation for filesystem operations from user paths.
---

# Document filesystem operations from user paths

Identify the reader and the task they need to complete with filesystem operations from user paths. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: resolved paths remain under the authorized root.

Provide a minimal example and a troubleshooting case covering traversal symlink and normal path. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
