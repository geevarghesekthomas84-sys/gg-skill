---
name: gg-cache-consistency-build
description: Use when implementing a requested change to consistency boundaries for cached reads.
---

# Build consistency boundaries for cached reads

Trace the current path for consistency boundaries for cached reads from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: staleness window is explicit for each user flow.

Cover the relevant normal and failure paths, including write-followed-by-read and expiry. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
