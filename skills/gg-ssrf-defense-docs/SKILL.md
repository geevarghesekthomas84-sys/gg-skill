---
name: gg-ssrf-defense-docs
description: Use when writing or updating documentation for server-side URL fetching.
---

# Document server-side URL fetching

Identify the reader and the task they need to complete with server-side URL fetching. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: untrusted URLs cannot reach private addresses or metadata services.

Provide a minimal example and a troubleshooting case covering redirect and DNS changes. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
