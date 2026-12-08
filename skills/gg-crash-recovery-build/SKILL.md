---
name: gg-crash-recovery-build
description: Use when implementing a requested change to recovery after application crashes.
---

# Build recovery after application crashes

Trace the current path for recovery after application crashes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: incomplete writes do not become accepted records.

Cover the relevant normal and failure paths, including kill during save. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
