---
name: gg-structured-output-build
description: Use when implementing a requested change to model responses constrained to a schema.
---

# Build model responses constrained to a schema

Trace the current path for model responses constrained to a schema from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: invalid output cannot cross the application boundary.

Cover the relevant normal and failure paths, including truncated JSON and extra fields. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
