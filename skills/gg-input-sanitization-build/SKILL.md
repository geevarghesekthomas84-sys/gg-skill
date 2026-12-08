---
name: gg-input-sanitization-build
description: Use when implementing a requested change to untrusted rich text and HTML rendering.
---

# Build untrusted rich text and HTML rendering

Trace the current path for untrusted rich text and HTML rendering from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: sanitized content cannot execute active markup.

Cover the relevant normal and failure paths, including encoded payload and allowed formatting. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
