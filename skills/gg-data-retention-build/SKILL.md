---
name: gg-data-retention-build
description: Use when implementing a requested change to expiry and deletion of stored records.
---

# Build expiry and deletion of stored records

Trace the current path for expiry and deletion of stored records from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: deletion respects legal holds and related references.

Cover the relevant normal and failure paths, including boundary dates and held records. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
