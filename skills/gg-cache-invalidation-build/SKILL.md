---
name: gg-cache-invalidation-build
description: Use when implementing a requested change to derived data cache freshness.
---

# Build derived data cache freshness

Trace the current path for derived data cache freshness from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: mutations invalidate every affected cache key.

Cover the relevant normal and failure paths, including write then read through cache. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
