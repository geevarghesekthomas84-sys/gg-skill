---
name: gg-date-inputs-build
description: Use when implementing a requested change to date and time entry across locales.
---

# Build date and time entry across locales

Trace the current path for date and time entry across locales from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: stored instants and displayed local times remain distinguishable.

Cover the relevant normal and failure paths, including DST boundary and invalid date. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
