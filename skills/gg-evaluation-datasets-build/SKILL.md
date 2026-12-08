---
name: gg-evaluation-datasets-build
description: Use when implementing a requested change to versioned datasets for agent evaluation.
---

# Build versioned datasets for agent evaluation

Trace the current path for versioned datasets for agent evaluation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: evaluation examples remain reproducible and uncontaminated.

Cover the relevant normal and failure paths, including seed replay and held-out case. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
