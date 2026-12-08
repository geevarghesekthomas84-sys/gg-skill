---
name: gg-backpressure-build
description: Use when implementing a requested change to control of work entering a busy system.
---

# Build control of work entering a busy system

Trace the current path for control of work entering a busy system from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: overload is rejected or queued within a known bound.

Cover the relevant normal and failure paths, including slow consumer and traffic burst. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
