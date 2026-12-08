---
name: gg-data-locality-build
description: Use when implementing a requested change to placement of data and computation.
---

# Build placement of data and computation

Trace the current path for placement of data and computation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: cross-region calls are explicit in latency and residency decisions.

Cover the relevant normal and failure paths, including region outage and residency rule. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
