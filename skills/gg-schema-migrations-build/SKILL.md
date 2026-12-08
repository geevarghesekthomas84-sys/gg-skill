---
name: gg-schema-migrations-build
description: Use when implementing a requested change to backward-compatible database migrations.
---

# Build backward-compatible database migrations

Trace the current path for backward-compatible database migrations from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old and new application versions coexist during rollout.

Cover the relevant normal and failure paths, including mixed-version read and write. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
