---
name: gg-event-contracts-docs
description: Use when writing or updating documentation for domain event schemas and consumers.
---

# Document domain event schemas and consumers

Identify the reader and the task they need to complete with domain event schemas and consumers. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: old consumers tolerate additive event changes.

Provide a minimal example and a troubleshooting case covering replay old and new payloads. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
