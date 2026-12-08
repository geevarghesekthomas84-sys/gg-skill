---
name: gg-search-endpoints-build
description: Use when implementing a requested change to filtered search APIs.
---

# Build filtered search APIs

Trace the current path for filtered search APIs from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: filters and sort order are deterministic across pages.

Cover the relevant normal and failure paths, including combined filters and equal sort keys. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
