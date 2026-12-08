---
name: gg-form-validation-build
description: Use when implementing a requested change to client-side form validation and server error display.
---

# Build client-side form validation and server error display

Trace the current path for client-side form validation and server error display from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: never discard entered values after validation fails.

Cover the relevant normal and failure paths, including invalid and valid submissions. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
