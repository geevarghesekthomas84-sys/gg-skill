---
name: gg-localization-build
description: Use when implementing a requested change to locale-aware text and formatting.
---

# Build locale-aware text and formatting

Trace the current path for locale-aware text and formatting from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: translated content does not truncate essential controls.

Cover the relevant normal and failure paths, including long strings and right-to-left layout. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
