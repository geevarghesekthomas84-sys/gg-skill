---
name: gg-log-redaction-docs
description: Use when writing or updating documentation for removal of secrets from telemetry.
---

# Document removal of secrets from telemetry

Identify the reader and the task they need to complete with removal of secrets from telemetry. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: structured logs never serialize configured secret fields.

Provide a minimal example and a troubleshooting case covering nested payload and exception. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
