---
name: gg-export-pipelines-build
description: Use when implementing a requested change to large data exports.
---

# Build large data exports

Trace the current path for large data exports from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: exported rows match the requested scope and stable ordering.

Cover the relevant normal and failure paths, including multi-page export and cancellation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
