---
name: gg-multi-tenancy-build
description: Use when implementing a requested change to tenant isolation in data and caches.
---

# Build tenant isolation in data and caches

Trace the current path for tenant isolation in data and caches from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: tenant identity scopes every read write and cache key.

Cover the relevant normal and failure paths, including cross-tenant request matrix. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
