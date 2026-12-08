---
name: gg-log-retention-build
description: Use when implementing a requested change to operational log storage lifecycle.
---

# Build operational log storage lifecycle

Trace the current path for operational log storage lifecycle from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: retention removes expired logs without deleting active evidence.

Cover the relevant normal and failure paths, including expiry boundary and incident hold. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
