---
name: gg-secure-storage-build
description: Use when implementing a requested change to mobile credential persistence.
---

# Build mobile credential persistence

Trace the current path for mobile credential persistence from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: credentials are not stored in ordinary preferences.

Cover the relevant normal and failure paths, including logout reinstall and backup. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
