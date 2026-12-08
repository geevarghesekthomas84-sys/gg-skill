---
name: gg-virtualized-lists-build
description: Use when implementing a requested change to long list rendering and scroll restoration.
---

# Build long list rendering and scroll restoration

Trace the current path for long list rendering and scroll restoration from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: virtualization keeps the focused item reachable.

Cover the relevant normal and failure paths, including keyboard navigation and variable row heights. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
