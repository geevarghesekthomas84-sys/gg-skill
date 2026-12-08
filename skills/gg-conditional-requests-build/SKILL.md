---
name: gg-conditional-requests-build
description: Use when implementing a requested change to ETag and conditional HTTP operations.
---

# Build ETag and conditional HTTP operations

Trace the current path for ETag and conditional HTTP operations from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: stale clients cannot overwrite a newer representation.

Cover the relevant normal and failure paths, including If-Match conflict and unchanged read. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
