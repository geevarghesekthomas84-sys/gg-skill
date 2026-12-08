---
name: gg-request-validation-build
description: Use when implementing a requested change to HTTP request parsing and schema validation.
---

# Build HTTP request parsing and schema validation

Trace the current path for HTTP request parsing and schema validation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: malformed input fails before domain mutation.

Cover the relevant normal and failure paths, including missing wrong-type and extra fields. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
