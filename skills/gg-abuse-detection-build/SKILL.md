---
name: gg-abuse-detection-build
description: Use when implementing a requested change to identifying abusive account activity.
---

# Build identifying abusive account activity

Trace the current path for identifying abusive account activity from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: legitimate bursts remain distinguishable from sustained abuse.

Cover the relevant normal and failure paths, including burst and distributed attempts. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
