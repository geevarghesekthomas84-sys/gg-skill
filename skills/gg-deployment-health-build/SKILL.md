---
name: gg-deployment-health-build
description: Use when implementing a requested change to post-deploy health verification.
---

# Build post-deploy health verification

Trace the current path for post-deploy health verification from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: health checks reflect user-facing dependencies.

Cover the relevant normal and failure paths, including dependency outage and recovery. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
