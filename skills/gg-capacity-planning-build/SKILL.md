---
name: gg-capacity-planning-build
description: Use when implementing a requested change to resource sizing for expected traffic.
---

# Build resource sizing for expected traffic

Trace the current path for resource sizing for expected traffic from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: capacity estimates include peak load and failure headroom.

Cover the relevant normal and failure paths, including peak replay and single-node loss. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
