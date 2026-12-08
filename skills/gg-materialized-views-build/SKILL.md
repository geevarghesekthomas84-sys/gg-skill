---
name: gg-materialized-views-build
description: Use when implementing a requested change to derived database views and refresh.
---

# Build derived database views and refresh

Trace the current path for derived database views and refresh from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: refresh produces a coherent snapshot for readers.

Cover the relevant normal and failure paths, including concurrent source writes. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
