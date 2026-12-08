---
name: gg-real-time-updates-build
description: Use when implementing a requested change to live UI updates from server events.
---

# Build live UI updates from server events

Trace the current path for live UI updates from server events from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: duplicate or stale events cannot regress visible state.

Cover the relevant normal and failure paths, including reconnect and out-of-order events. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
