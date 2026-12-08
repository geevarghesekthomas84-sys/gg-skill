---
name: gg-keyboard-navigation-build
description: Use when implementing a requested change to keyboard navigation across interactive controls.
---

# Build keyboard navigation across interactive controls

Trace the current path for keyboard navigation across interactive controls from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: focus order follows the visible task flow.

Cover the relevant normal and failure paths, including Tab and Shift+Tab paths. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
