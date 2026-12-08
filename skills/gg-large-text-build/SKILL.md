---
name: gg-large-text-build
description: Use when implementing a requested change to font scaling and dynamic type.
---

# Build font scaling and dynamic type

Trace the current path for font scaling and dynamic type from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: essential actions remain reachable at maximum text size.

Cover the relevant normal and failure paths, including large type and landscape. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
