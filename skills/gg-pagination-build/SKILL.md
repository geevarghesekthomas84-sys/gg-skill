---
name: gg-pagination-build
description: Use when implementing a requested change to cursor pagination of changing collections.
---

# Build cursor pagination of changing collections

Trace the current path for cursor pagination of changing collections from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: items are not silently skipped or repeated across pages.

Cover the relevant normal and failure paths, including insert between page requests. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
