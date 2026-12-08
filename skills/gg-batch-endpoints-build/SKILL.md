---
name: gg-batch-endpoints-build
description: Use when implementing a requested change to multi-item API operations.
---

# Build multi-item API operations

Trace the current path for multi-item API operations from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: partial results identify exactly which items changed.

Cover the relevant normal and failure paths, including mixed valid and invalid items. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
