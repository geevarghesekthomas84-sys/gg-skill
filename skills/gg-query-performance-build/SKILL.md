---
name: gg-query-performance-build
description: Use when implementing a requested change to query plans for high-volume reads.
---

# Build query plans for high-volume reads

Trace the current path for query plans for high-volume reads from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: performance work preserves returned records and ordering.

Cover the relevant normal and failure paths, including plan and result comparison. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
