---
name: gg-file-downloads-build
description: Use when implementing a requested change to browser download actions and status.
---

# Build browser download actions and status

Trace the current path for browser download actions and status from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: failed downloads are visible and retriable.

Cover the relevant normal and failure paths, including expired link and interrupted transfer. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
