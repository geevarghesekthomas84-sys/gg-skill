---
name: gg-service-boundaries-build
description: Use when implementing a requested change to service decomposition decisions.
---

# Build service decomposition decisions

Trace the current path for service decomposition decisions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a split has a clear owner for transactions and failures.

Cover the relevant normal and failure paths, including cross-service failure scenario. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
