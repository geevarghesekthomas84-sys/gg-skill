---
name: gg-infrastructure-drift-build
description: Use when implementing a requested change to deployed infrastructure versus declared state.
---

# Build deployed infrastructure versus declared state

Trace the current path for deployed infrastructure versus declared state from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: unreviewed drift is detected before apply.

Cover the relevant normal and failure paths, including manual change and plan output. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
