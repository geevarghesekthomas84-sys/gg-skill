---
name: gg-visual-regression-build
description: Use when implementing a requested change to visual changes across viewports.
---

# Build visual changes across viewports

Trace the current path for visual changes across viewports from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: intentional appearance changes are reviewed before baseline updates.

Cover the relevant normal and failure paths, including mobile desktop and dark mode. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
