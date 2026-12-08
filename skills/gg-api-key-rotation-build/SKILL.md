---
name: gg-api-key-rotation-build
description: Use when implementing a requested change to service API credential rotation.
---

# Build service API credential rotation

Trace the current path for service API credential rotation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old and new keys overlap only for the planned window.

Cover the relevant normal and failure paths, including rotation and revoked key. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
