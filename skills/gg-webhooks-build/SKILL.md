---
name: gg-webhooks-build
description: Use when implementing a requested change to incoming webhook processing.
---

# Build incoming webhook processing

Trace the current path for incoming webhook processing from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: unverified or duplicate deliveries do not mutate state.

Cover the relevant normal and failure paths, including bad signature and duplicate delivery. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
