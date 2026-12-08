---
name: gg-dependency-review-build
description: Use when implementing a requested change to third-party dependency updates.
---

# Build third-party dependency updates

Trace the current path for third-party dependency updates from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: upgrades preserve behavior and use verified advisories.

Cover the relevant normal and failure paths, including lockfile diff and focused tests. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
