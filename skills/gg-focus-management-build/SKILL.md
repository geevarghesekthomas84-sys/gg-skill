---
name: gg-focus-management-build
description: Use when implementing a requested change to focus after dialogs and route changes.
---

# Build focus after dialogs and route changes

Trace the current path for focus after dialogs and route changes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: focus returns to the invoking control when a dialog closes.

Cover the relevant normal and failure paths, including open close and Escape paths. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
