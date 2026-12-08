---
name: gg-form-autosave-build
description: Use when implementing a requested change to draft form persistence across navigation.
---

# Build draft form persistence across navigation

Trace the current path for draft form persistence across navigation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: an older save cannot overwrite a newer draft.

Cover the relevant normal and failure paths, including rapid edits and offline retry. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
