---
name: gg-api-deprecation-build
description: Use when implementing a requested change to public endpoint retirement.
---

# Build public endpoint retirement

Trace the current path for public endpoint retirement from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: consumers have a verified migration path before removal.

Cover the relevant normal and failure paths, including old client telemetry and sunset response. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
