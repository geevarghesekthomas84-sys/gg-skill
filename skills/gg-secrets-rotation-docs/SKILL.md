---
name: gg-secrets-rotation-docs
description: Use when writing or updating documentation for production credential rollover.
---

# Document production credential rollover

Identify the reader and the task they need to complete with production credential rollover. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: rotation does not require downtime or expose old secrets.

Provide a minimal example and a troubleshooting case covering dual-key window and rollback. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
