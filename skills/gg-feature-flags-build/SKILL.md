---
name: gg-feature-flags-build
description: Use when implementing a requested change to controlled feature rollout.
---

# Build controlled feature rollout

Trace the current path for controlled feature rollout from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: turning a flag off restores the old path safely.

Cover the relevant normal and failure paths, including on off and partial rollout. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
