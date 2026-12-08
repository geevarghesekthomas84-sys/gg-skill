---
name: gg-flaky-tests-build
description: Use when implementing a requested change to nondeterministic test diagnosis.
---

# Build nondeterministic test diagnosis

Trace the current path for nondeterministic test diagnosis from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: retries do not hide the underlying race.

Cover the relevant normal and failure paths, including seed time and scheduling isolation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
