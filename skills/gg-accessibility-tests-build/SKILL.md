---
name: gg-accessibility-tests-build
description: Use when implementing a requested change to automated and manual accessibility checks.
---

# Build automated and manual accessibility checks

Trace the current path for automated and manual accessibility checks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: automation does not replace keyboard and screen reader review.

Cover the relevant normal and failure paths, including focus and accessible name checks. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
