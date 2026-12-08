---
name: gg-backup-restore-docs
description: Use when writing or updating documentation for recoverable database backups.
---

# Document recoverable database backups

Identify the reader and the task they need to complete with recoverable database backups. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: a backup is usable only after a restore succeeds.

Provide a minimal example and a troubleshooting case covering restore into disposable database. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
