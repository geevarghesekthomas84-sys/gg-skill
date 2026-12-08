---
name: gg-release-automation-build
description: Use when implementing a requested change to versioned release preparation.
---

# Build versioned release preparation

Trace the current path for versioned release preparation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: published artifact matches the reviewed commit and version.

Cover the relevant normal and failure paths, including artifact checksum and tag. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
