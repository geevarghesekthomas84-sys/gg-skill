---
name: gg-read-replicas-build
description: Use when implementing a requested change to replica-backed reads after writes.
---

# Build replica-backed reads after writes

Trace the current path for replica-backed reads after writes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: read-after-write flows do not silently show stale state.

Cover the relevant normal and failure paths, including replica lag and failover. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
