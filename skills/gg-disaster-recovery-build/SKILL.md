---
name: gg-disaster-recovery-build
description: Use when implementing a requested change to recovery of service after regional failure.
---

# Build recovery of service after regional failure

Trace the current path for recovery of service after regional failure from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: recovery steps meet measured RPO and RTO.

Cover the relevant normal and failure paths, including restore drill and missing dependency. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
