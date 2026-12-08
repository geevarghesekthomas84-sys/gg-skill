---
name: gg-accessible-tables-build
description: Use when implementing a requested change to semantic data tables and sorting.
---

# Build semantic data tables and sorting

Trace the current path for semantic data tables and sorting from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: column headers and sort state are exposed to assistive technology.

Cover the relevant normal and failure paths, including keyboard sort and screen reader labels. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
