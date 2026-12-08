---
name: gg-snapshot-testing-build
description: Use when implementing a requested change to maintained expected-output snapshots.
---

# Build maintained expected-output snapshots

Trace the current path for maintained expected-output snapshots from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: snapshot updates are reviewed for behavioral changes.

Cover the relevant normal and failure paths, including unexpected field and intentional update. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
