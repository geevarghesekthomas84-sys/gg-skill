---
name: gg-client-routing-build
description: Use when implementing a requested change to navigation and deep links.
---

# Build navigation and deep links

Trace the current path for navigation and deep links from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: refreshing a deep link restores the intended page.

Cover the relevant normal and failure paths, including direct URL and back navigation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
