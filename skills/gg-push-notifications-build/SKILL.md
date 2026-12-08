---
name: gg-push-notifications-build
description: Use when implementing a requested change to push delivery and navigation.
---

# Build push delivery and navigation

Trace the current path for push delivery and navigation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: duplicate pushes do not create duplicate actions.

Cover the relevant normal and failure paths, including permission denied and repeated payload. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
