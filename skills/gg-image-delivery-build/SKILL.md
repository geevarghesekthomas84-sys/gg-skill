---
name: gg-image-delivery-build
description: Use when implementing a requested change to responsive images and fallbacks.
---

# Build responsive images and fallbacks

Trace the current path for responsive images and fallbacks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: failed media does not hide essential meaning.

Cover the relevant normal and failure paths, including slow image and missing asset. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
