---
name: gg-conditional-requests-debug
description: Use when diagnosing an error or regression in ETag and conditional HTTP operations.
---

# Debug ETag and conditional HTTP operations

Capture expected and actual behavior for ETag and conditional HTTP operations. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: stale clients cannot overwrite a newer representation. Include If-Match conflict and unchanged read in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
