---
name: gg-time-dependent-tests-build
description: Use when implementing a requested change to deterministic tests of clocks and schedules.
---

# Build deterministic tests of clocks and schedules

Trace the current path for deterministic tests of clocks and schedules from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: test results do not depend on wall-clock timing.

Cover the relevant normal and failure paths, including DST boundary and delayed callback. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
