---
name: gg-data-retention-debug
description: Use when diagnosing an error or regression in expiry and deletion of stored records.
---

# Debug expiry and deletion of stored records

Capture expected and actual behavior for expiry and deletion of stored records. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: deletion respects legal holds and related references. Include boundary dates and held records in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
