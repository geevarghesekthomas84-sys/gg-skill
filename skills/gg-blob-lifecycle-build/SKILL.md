---
name: gg-blob-lifecycle-build
description: Use when implementing a requested change to object storage references and cleanup.
---

# Build object storage references and cleanup

Trace the current path for object storage references and cleanup from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: cleanup never deletes a blob still referenced by a record.

Cover the relevant normal and failure paths, including concurrent detach and retry. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
