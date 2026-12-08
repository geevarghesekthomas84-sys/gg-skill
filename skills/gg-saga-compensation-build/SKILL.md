---
name: gg-saga-compensation-build
description: Use when implementing a requested change to multi-step distributed transactions.
---

# Build multi-step distributed transactions

Trace the current path for multi-step distributed transactions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: partial completion has a defined recovery path.

Cover the relevant normal and failure paths, including failure after external side effect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
