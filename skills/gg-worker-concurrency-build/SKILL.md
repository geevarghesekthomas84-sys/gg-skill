---
name: gg-worker-concurrency-build
description: Use when implementing a requested change to background worker throughput tuning.
---

# Build background worker throughput tuning

Trace the current path for background worker throughput tuning from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: parallelism does not exceed downstream capacity.

Cover the relevant normal and failure paths, including burst queue and slow dependency. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
