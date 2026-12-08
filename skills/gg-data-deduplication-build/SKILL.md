---
name: gg-data-deduplication-build
description: Use when implementing a requested change to merging repeated source records.
---

# Build merging repeated source records

Trace the current path for merging repeated source records from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: merge preserves provenance and avoids data loss.

Cover the relevant normal and failure paths, including conflicting fields and repeated import. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
