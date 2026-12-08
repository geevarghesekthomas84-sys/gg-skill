---
name: gg-partition-management-build
description: Use when implementing a requested change to table partition creation and pruning.
---

# Build table partition creation and pruning

Trace the current path for table partition creation and pruning from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: boundary records land in a queryable partition.

Cover the relevant normal and failure paths, including month rollover and missing partition. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
