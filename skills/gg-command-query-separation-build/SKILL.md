---
name: gg-command-query-separation-build
description: Use when implementing a requested change to separate read and write models.
---

# Build separate read and write models

Trace the current path for separate read and write models from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: read projections cannot authorize a write alone.

Cover the relevant normal and failure paths, including stale projection and denied command. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
