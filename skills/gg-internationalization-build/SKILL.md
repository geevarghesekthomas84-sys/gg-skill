---
name: gg-internationalization-build
description: Use when implementing a requested change to translated interface strings and plural rules.
---

# Build translated interface strings and plural rules

Trace the current path for translated interface strings and plural rules from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: missing translations never hide required actions.

Cover the relevant normal and failure paths, including plural counts and fallback locale. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
