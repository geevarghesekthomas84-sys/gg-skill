---
name: gg-scheduled-jobs-build
description: Use when implementing a requested change to time-based background tasks.
---

# Build time-based background tasks

Trace the current path for time-based background tasks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: missed or repeated triggers do not corrupt state.

Cover the relevant normal and failure paths, including delayed and duplicate run. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
