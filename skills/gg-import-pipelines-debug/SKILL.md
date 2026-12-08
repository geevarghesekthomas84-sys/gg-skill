---
name: gg-import-pipelines-debug
description: Use when diagnosing an error or regression in CSV and JSON ingestion.
---

# Debug CSV and JSON ingestion

Capture expected and actual behavior for CSV and JSON ingestion. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: bad rows are reported without corrupting accepted rows. Include mixed valid and invalid batch in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
