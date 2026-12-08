---
name: gg-soft-deletion-debug
description: Use when diagnosing an error or regression in logical deletion and restoration.
---

# Debug logical deletion and restoration

Capture expected and actual behavior for logical deletion and restoration. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: deleted records stay excluded from ordinary reads. Include restore and unique-key reuse in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
