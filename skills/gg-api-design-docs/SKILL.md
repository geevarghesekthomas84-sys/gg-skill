---
name: gg-api-design-docs
description: Use when writing or updating documentation for public interface design.
---

# Document public interface design

Identify the reader and the task they need to complete with public interface design. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: callers can handle errors without parsing message text.

Provide a minimal example and a troubleshooting case covering consumer examples and error cases. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
