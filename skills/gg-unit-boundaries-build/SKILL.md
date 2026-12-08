---
name: gg-unit-boundaries-build
description: Use when implementing a requested change to pure business logic tests.
---

# Build pure business logic tests

Trace the current path for pure business logic tests from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: tests assert public results rather than internal call order.

Cover the relevant normal and failure paths, including boundary and invalid inputs. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
