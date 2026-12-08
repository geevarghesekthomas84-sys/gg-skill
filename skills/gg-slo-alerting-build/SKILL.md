---
name: gg-slo-alerting-build
description: Use when implementing a requested change to user-facing service level alerts.
---

# Build user-facing service level alerts

Trace the current path for user-facing service level alerts from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: alerts trigger on sustained user impact rather than noise.

Cover the relevant normal and failure paths, including burn-rate window and recovery. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
