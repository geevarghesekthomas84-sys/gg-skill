---
name: gg-network-handoffs-build
description: Use when implementing a requested change to connectivity changes between networks.
---

# Build connectivity changes between networks

Trace the current path for connectivity changes between networks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: in-flight writes are resolved before retry.

Cover the relevant normal and failure paths, including Wi-Fi to cellular transition. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
