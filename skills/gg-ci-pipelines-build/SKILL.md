---
name: gg-ci-pipelines-build
description: Use when implementing a requested change to continuous integration gates.
---

# Build continuous integration gates

Trace the current path for continuous integration gates from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: failed required checks block the merge path.

Cover the relevant normal and failure paths, including failing test and passing rerun. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
