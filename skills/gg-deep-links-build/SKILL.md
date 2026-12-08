---
name: gg-deep-links-build
description: Use when implementing a requested change to mobile deep-link routing.
---

# Build mobile deep-link routing

Trace the current path for mobile deep-link routing from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: invalid links fail safely without opening privileged screens.

Cover the relevant normal and failure paths, including cold and warm launch. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
