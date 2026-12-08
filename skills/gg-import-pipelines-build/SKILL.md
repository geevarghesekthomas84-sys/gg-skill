---
name: gg-import-pipelines-build
description: Use when implementing a requested change to CSV and JSON ingestion.
---

# Build CSV and JSON ingestion

Trace the current path for CSV and JSON ingestion from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: bad rows are reported without corrupting accepted rows.

Cover the relevant normal and failure paths, including mixed valid and invalid batch. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
