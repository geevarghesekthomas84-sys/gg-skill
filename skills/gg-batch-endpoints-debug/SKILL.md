---
name: gg-batch-endpoints-debug
description: Use when diagnosing an error or regression in multi-item API operations.
---

# Debug multi-item API operations

Capture expected and actual behavior for multi-item API operations. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: partial results identify exactly which items changed. Include mixed valid and invalid items in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
