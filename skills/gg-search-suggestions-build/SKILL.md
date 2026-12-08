---
name: gg-search-suggestions-build
description: Use when implementing a requested change to asynchronous search suggestions.
---

# Build asynchronous search suggestions

Trace the current path for asynchronous search suggestions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: late responses cannot replace newer query results.

Cover the relevant normal and failure paths, including out-of-order responses and empty query. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
