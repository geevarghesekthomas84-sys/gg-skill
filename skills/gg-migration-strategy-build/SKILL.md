---
name: gg-migration-strategy-build
description: Use when implementing a requested change to incremental replacement of legacy code.
---

# Build incremental replacement of legacy code

Trace the current path for incremental replacement of legacy code from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old and new paths agree while traffic shifts.

Cover the relevant normal and failure paths, including shadow comparison and rollback. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
