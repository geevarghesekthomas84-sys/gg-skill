---
name: gg-cdc-pipelines-build
description: Use when implementing a requested change to change-data-capture consumers.
---

# Build change-data-capture consumers

Trace the current path for change-data-capture consumers from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: replayed events cannot corrupt materialized state.

Cover the relevant normal and failure paths, including duplicate and out-of-order change. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
