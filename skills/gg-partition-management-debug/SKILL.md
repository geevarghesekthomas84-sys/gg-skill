---
name: gg-partition-management-debug
description: Use when diagnosing an error or regression in table partition creation and pruning.
---

# Debug table partition creation and pruning

Capture expected and actual behavior for table partition creation and pruning. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: boundary records land in a queryable partition. Include month rollover and missing partition in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
