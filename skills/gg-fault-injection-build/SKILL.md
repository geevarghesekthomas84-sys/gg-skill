---
name: gg-fault-injection-build
description: Use when implementing a requested change to controlled dependency failure tests.
---

# Build controlled dependency failure tests

Trace the current path for controlled dependency failure tests from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: failure injection cannot affect unrelated test runs.

Cover the relevant normal and failure paths, including timeout and partial response. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
