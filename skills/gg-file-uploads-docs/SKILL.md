---
name: gg-file-uploads-docs
description: Use when writing or updating documentation for streamed upload validation.
---

# Document streamed upload validation

Identify the reader and the task they need to complete with streamed upload validation. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: untrusted filenames never determine filesystem paths.

Provide a minimal example and a troubleshooting case covering oversized file and path-like name. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
