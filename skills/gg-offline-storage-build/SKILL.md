---
name: gg-offline-storage-build
description: Use when implementing a requested change to local mobile persistence.
---

# Build local mobile persistence

Trace the current path for local mobile persistence from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: queued edits survive restart and sync once.

Cover the relevant normal and failure paths, including airplane mode and reconnect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
