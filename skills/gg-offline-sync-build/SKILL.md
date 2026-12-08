---
name: gg-offline-sync-build
description: Use when implementing a requested change to offline edits and reconciliation.
---

# Build offline edits and reconciliation

Trace the current path for offline edits and reconciliation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: conflicts preserve user intent and are visible.

Cover the relevant normal and failure paths, including concurrent offline edits. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
