---
name: gg-time-series-rollups-build
description: Use when implementing a requested change to aggregated time-series data.
---

# Build aggregated time-series data

Trace the current path for aggregated time-series data from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: rollups preserve boundary and timezone semantics.

Cover the relevant normal and failure paths, including late event and daylight-saving change. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
