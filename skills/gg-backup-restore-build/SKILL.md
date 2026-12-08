---
name: gg-backup-restore-build
description: Use when implementing a requested change to recoverable database backups.
---

# Build recoverable database backups

Trace the current path for recoverable database backups from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a backup is usable only after a restore succeeds.

Cover the relevant normal and failure paths, including restore into disposable database. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
