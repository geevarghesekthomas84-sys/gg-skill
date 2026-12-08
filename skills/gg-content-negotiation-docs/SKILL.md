---
name: gg-content-negotiation-docs
description: Use when writing or updating documentation for request and response media types.
---

# Document request and response media types

Identify the reader and the task they need to complete with request and response media types. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: unsupported representations fail with a stable contract.

Provide a minimal example and a troubleshooting case covering missing Accept and wrong Content-Type. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
