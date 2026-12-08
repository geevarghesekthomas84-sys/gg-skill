---
name: gg-streaming-responses-build
description: Use when implementing a requested change to incremental API response delivery.
---

# Build incremental API response delivery

Trace the current path for incremental API response delivery from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: client cancellation releases server resources.

Cover the relevant normal and failure paths, including large response and early disconnect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
