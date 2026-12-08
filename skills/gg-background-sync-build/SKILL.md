---
name: gg-background-sync-build
description: Use when implementing a requested change to mobile synchronization under OS scheduling.
---

# Build mobile synchronization under OS scheduling

Trace the current path for mobile synchronization under OS scheduling from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: interrupted sync resumes without duplicate mutation.

Cover the relevant normal and failure paths, including app kill and reconnect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
