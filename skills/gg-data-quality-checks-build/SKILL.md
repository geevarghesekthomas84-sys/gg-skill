---
name: gg-data-quality-checks-build
description: Use when implementing a requested change to checks on incoming datasets.
---

# Build checks on incoming datasets

Trace the current path for checks on incoming datasets from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: rejected data is traceable to its source row.

Cover the relevant normal and failure paths, including null key and distribution shift. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
