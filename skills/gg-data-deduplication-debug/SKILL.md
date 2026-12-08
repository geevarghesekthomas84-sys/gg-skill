---
name: gg-data-deduplication-debug
description: Use when diagnosing an error or regression in merging repeated source records.
---

# Debug merging repeated source records

Capture expected and actual behavior for merging repeated source records. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: merge preserves provenance and avoids data loss. Include conflicting fields and repeated import in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
