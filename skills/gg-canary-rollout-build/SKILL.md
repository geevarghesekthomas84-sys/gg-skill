---
name: gg-canary-rollout-build
description: Use when implementing a requested change to progressive deployment to small cohorts.
---

# Build progressive deployment to small cohorts

Trace the current path for progressive deployment to small cohorts from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: rollback triggers before widespread user impact.

Cover the relevant normal and failure paths, including bad canary and healthy baseline. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
