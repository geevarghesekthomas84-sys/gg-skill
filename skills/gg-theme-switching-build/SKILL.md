---
name: gg-theme-switching-build
description: Use when implementing a requested change to light dark and high-contrast themes.
---

# Build light dark and high-contrast themes

Trace the current path for light dark and high-contrast themes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: stored theme choice does not cause unreadable content.

Cover the relevant normal and failure paths, including first paint and system preference change. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
