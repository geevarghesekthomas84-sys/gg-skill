---
name: gg-load-testing-build
description: Use when implementing a requested change to capacity tests under realistic traffic.
---

# Build capacity tests under realistic traffic

Trace the current path for capacity tests under realistic traffic from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: load generators report errors as well as throughput.

Cover the relevant normal and failure paths, including ramp-up and saturation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
