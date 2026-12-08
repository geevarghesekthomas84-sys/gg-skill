---
name: gg-search-indexing-build
description: Use when implementing a requested change to index synchronization from primary records.
---

# Build index synchronization from primary records

Trace the current path for index synchronization from primary records from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: deletes and updates eventually converge in search.

Cover the relevant normal and failure paths, including update delete and replay. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
