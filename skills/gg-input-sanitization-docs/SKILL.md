---
name: gg-input-sanitization-docs
description: Use when writing or updating documentation for untrusted rich text and HTML rendering.
---

# Document untrusted rich text and HTML rendering

Identify the reader and the task they need to complete with untrusted rich text and HTML rendering. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: sanitized content cannot execute active markup.

Provide a minimal example and a troubleshooting case covering encoded payload and allowed formatting. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
