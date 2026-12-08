---
name: gg-api-design-build
description: Use when implementing a requested change to public interface design.
---

# Build public interface design

Trace the current path for public interface design from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: callers can handle errors without parsing message text.

Cover the relevant normal and failure paths, including consumer examples and error cases. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
