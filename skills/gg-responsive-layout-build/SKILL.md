---
name: gg-responsive-layout-build
description: Use when implementing a requested change to layouts across narrow and wide viewports.
---

# Build layouts across narrow and wide viewports

Trace the current path for layouts across narrow and wide viewports from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: content remains usable without horizontal overflow.

Cover the relevant normal and failure paths, including phone tablet and desktop widths. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
