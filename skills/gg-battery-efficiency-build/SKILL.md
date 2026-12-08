---
name: gg-battery-efficiency-build
description: Use when implementing a requested change to background work and battery use.
---

# Build background work and battery use

Trace the current path for background work and battery use from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: background polling stops when no longer needed.

Cover the relevant normal and failure paths, including foreground background transition. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
